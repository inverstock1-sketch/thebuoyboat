// TBB-11: one command, exact clean checkout, separate evidence, existing runtimes only.
import {spawnSync} from 'node:child_process';
import {existsSync, readdirSync, realpathSync, statSync} from 'node:fs';
import {mkdir, mkdtemp, writeFile, readFile} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {executeBrowser} from './tbb06-browser.mjs';
import {executePg, discoverPg, cleanEnv} from './tbb08-postgres.mjs';
const root=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const states=['PASS','FAIL','BLOCKED'];
export const expected=Object.freeze({node:102,browser:14,sql:58});
export function overall(statuses,requiredCount=4){
 return statuses.includes('FAIL')?'FAIL':statuses.length===requiredCount&&statuses.every(s=>s==='PASS')?'PASS':'BLOCKED';
}
export function installedBrowsers({platform=process.platform,env=process.env,exists=p=>{try{return statSync(p).isFile()}catch{return false}}}={}){
 const chrome=[],edge=[];
 if(platform==='win32'){
  for(const d of [env.PROGRAMFILES,env['PROGRAMFILES(X86)'],env.LOCALAPPDATA].filter(d=>d&&path.win32.isAbsolute(d))){
   chrome.push(path.win32.join(d,'Google','Chrome','Application','chrome.exe'));
   edge.push(path.win32.join(d,'Microsoft','Edge','Application','msedge.exe'));
  }
 }else if(platform==='darwin'){
  chrome.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
  edge.push('/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge');
 }else{
  chrome.push('/usr/bin/google-chrome-stable','/usr/bin/google-chrome','/opt/google/chrome/chrome');
  edge.push('/usr/bin/microsoft-edge-stable','/usr/bin/microsoft-edge','/opt/microsoft/msedge/msedge');
 }
 return {chrome:chrome.find(exists)||null,edge:edge.find(exists)||null};
}
export function nodeVerdict(exit,log){
 const get=k=>{const m=log.match(new RegExp('^# '+k+' (\\d+)\\r?$','m'));return m?Number(m[1]):null};
 const total=get('tests'),passed=get('pass'),fail=get('fail'),skipped=get('skipped'),cancelled=get('cancelled'),todo=get('todo');
 return {status:exit===0&&total===expected.node&&passed===total&&fail===0&&skipped===0&&cancelled===0&&todo===0?'PASS':'FAIL',total,passed,fail,skipped,cancelled,todo};
}
export function browserVerdict(r,pngsOK){
 const passed=r.checks?.filter(c=>c.status==='PASS').length||0;
 const status=r.status==='PASS'?(passed===expected.browser&&r.checks.length===expected.browser&&r.pageErrors?.length===0&&r.externalResponses?.length===0&&r.screenshots?.length===10&&pngsOK&&!r.cleanupWarning?'PASS':'FAIL'):states.includes(r.status)?r.status:'FAIL';
 return {status,passed,total:expected.browser,version:r.browser||null,screenshots:r.screenshots?.length||0,reason:r.reason||r.cleanupWarning||null};
}
export function sqlVerdict(r){
 const passed=new Set(r.sqlAssertions||[]).size;
 const status=r.status==='PASS'?(passed===expected.sql&&r.steps?.length===17&&r.steps.every(s=>s.status==='PASS')&&r.cleanup==='PASS'?'PASS':'FAIL'):states.includes(r.status)?r.status:'FAIL';
 return {status,passed,total:expected.sql,version:r.database||null,cleanup:r.cleanup,reason:r.reason||null};
}
function inside(parent,child){const rel=path.relative(parent,child);return rel===''||(!rel.startsWith('..'+path.sep)&&rel!=='..'&&!path.isAbsolute(rel))}
function git(args){
 const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^GIT_/i.test(k)));
 const r=spawnSync('git',['--no-optional-locks','-c','core.fsmonitor=false','-C',root,...args],{env,encoding:'utf8',windowsHide:true,timeout:30000,maxBuffer:4*1024*1024});
 if(r.error||r.status!==0)throw Error('Git verification unavailable: '+args[0]);
 return r.stdout.trim();
}
function verify(sha){
 if(!/^[a-f0-9]{40}$/.test(sha||''))throw Error('Supply the full expected commit using --commit <sha>');
 if(realpathSync(git(['rev-parse','--show-toplevel']))!==root)throw Error('Run from a dedicated repository checkout, not a nested directory');
 const actual=git(['rev-parse','HEAD']);
 if(actual!==sha)throw Error('Unexpected checkout commit; expected '+sha+' got '+actual);
 if(git(['status','--porcelain=v1','--untracked-files=all','--ignored=matching']))throw Error('Checkout must contain only clean tracked source; create an isolated fresh checkout');
 return actual;
}
async function evidenceDirectory(out){
 if(!out){const tmp=realpathSync(os.tmpdir());if(inside(root,tmp))throw Error('Temporary path must be outside the source checkout');return mkdtemp(path.join(tmp,'tbb11-acceptance-'))}
 if(!path.isAbsolute(out))throw Error('--out must be an absolute, new directory outside the source checkout');
 const parent=realpathSync(path.dirname(out)),target=path.join(parent,path.basename(out));
 if(inside(root,target))throw Error('Evidence must remain outside the source checkout');
 await mkdir(target);return target;
}
async function validPngs(dir,r){
 const names=r.screenshots||[];
 const expectedNames=['viewport-320.png','viewport-390.png','viewport-768.png','viewport-1440.png','search-320-en.png','search-320-es.png','search-390-en.png','search-390-es.png','synthetic-listing.png','product-reference-390-es.png'];
 if(names.length!==10||expectedNames.some(n=>!names.includes(n)))return false;
 try{for(const name of expectedNames){const b=await readFile(path.join(dir,name));if(b.length<24||b.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')return false}}catch{return false}
 return true;
}
function failure(e){return {status:'FAIL',reason:String(e.message||e).slice(0,1000)}}
export async function run({commit,out,suite='all'}){
 if(!['all','desktop','postgres'].includes(suite))throw Error('Unsupported acceptance suite');
 verify(commit);const directory=await evidenceDirectory(out);
 const results={stage:'TBB-12',commit,utc:new Date().toISOString(),nodeVersion:process.version,scope:'Local synthetic laboratory only; no Supabase production or real devices',suite,status:'BLOCKED',results:{},productionApproved:false};
 const save=async()=>writeFile(path.join(directory,'acceptance.json'),JSON.stringify(results,null,2)+'\n');
 await save();
 const record=async(name,work)=>{console.log('Validating '+name+' ...');try{results.results[name]=await work()}catch(e){results.results[name]=failure(e)}await save();console.log(name+': '+results.results[name].status)};
 if(suite!=='postgres')await record('node',async()=>{
  const files=readdirSync(path.join(root,'tests')).filter(n=>n.endsWith('.test.mjs')).sort().map(n=>path.join(root,'tests',n));
  const env=Object.fromEntries(Object.entries(cleanEnv()).filter(([k])=>!/^NODE_OPTIONS$/i.test(k)));
  const p=spawnSync(process.execPath,['--test','--test-reporter=tap',...files],{cwd:root,env,encoding:'utf8',timeout:180000,maxBuffer:8*1024*1024,windowsHide:true});
  const output=(p.stdout||'')+'\n'+(p.stderr||'')+(p.error?'\n'+p.error.message:'');
  await writeFile(path.join(directory,'node-tests.txt'),output);return nodeVerdict(p.status,output);
 });
 const browsers=installedBrowsers();
 if(suite!=='postgres')for(const name of ['chrome','edge'])await record(name,async()=>{
  const dir=path.join(directory,name);const r=await executeBrowser({browser:browsers[name],outputDir:dir,screenshots:true});
  return browserVerdict(r,await validPngs(dir,r));
 });
 if(suite!=='desktop')await record('postgres',async()=>sqlVerdict(await executePg({binaries:discoverPg(),outputDir:path.join(directory,'postgres')})));
 try{verify(commit)}catch(e){results.integrity=failure(e)}
 results.status=results.integrity?'FAIL':overall(Object.values(results.results).map(r=>r.status),suite==='desktop'?3:suite==='postgres'?1:4);
 await save();
 const rows=Object.entries(results.results).map(([k,r])=>'| '+k+' | '+r.status+' | '+(r.passed??0)+'/'+(r.total??expected[k]??'—')+' |');
 await writeFile(path.join(directory,'Resumen.md'),['# THE BUOY BOAT — TBB-12','Commit: '+commit,'Suite: '+suite,'Resultado local: **'+results.status+'**','','| Prueba | Estado | Comprobaciones |','|---|---|---|',...rows,'','No autoriza producción. Dispositivos físicos, servicios reales, migración y reversión requieren validación independiente.'].join('\n')+'\n');
 return {directory,...results};
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 try{
  const args=process.argv.slice(2),flags=new Map();
  for(let i=0;i<args.length;i+=2){if(!['--commit','--out','--suite'].includes(args[i])||flags.has(args[i])||!args[i+1]||args[i+1].startsWith('--'))throw Error('Usage: node tools/tbb11-acceptance.mjs --commit <full sha> [--out <new absolute evidence directory>] [--suite all|desktop|postgres]');flags.set(args[i],args[i+1])}
  const r=await run({commit:flags.get('--commit'),out:flags.get('--out'),suite:flags.get('--suite')||'all'});console.log(JSON.stringify(r,null,2));process.exitCode=r.status==='PASS'?0:r.status==='BLOCKED'?2:1;
 }catch(e){console.error(e.message);process.exitCode=1}
}
