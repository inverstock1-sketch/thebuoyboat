// TBB-08: native PostgreSQL, entirely disposable local cluster; no Supabase credentials.
// Node 24+. No package install, existing PostgreSQL only.
import {spawn,spawnSync} from 'node:child_process';
import {existsSync,readdirSync,realpathSync} from 'node:fs';
import {mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import {createServer} from 'node:net';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {runConcurrency} from './tbb12-concurrency.mjs';
import {runMigrationRehearsal} from './tbb15-migration.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const required=['postgres','initdb','pg_ctl','psql','pg_dump','pg_restore'];
const delay=ms=>new Promise(r=>setTimeout(r,ms));
export function discoverPg({platform=process.platform,env=process.env,exists=existsSync,dirs=readdirSync}={}){
 const p=platform==='win32'?path.win32:path.posix,exe=platform==='win32'?'.exe':'';
 const make=dir=>Object.fromEntries(required.map(name=>[name,p.join(dir,name+exe)]));
 const candidates=[];
 if(env.TBB_PG_BIN){if(!p.isAbsolute(env.TBB_PG_BIN))throw Error('TBB_PG_BIN must be an absolute installed binary directory');return Object.values(make(env.TBB_PG_BIN)).every(exists)?make(env.TBB_PG_BIN):null}
 for(const dir of (env.PATH||env.Path||'').split(p.delimiter).filter(Boolean))if(p.isAbsolute(dir))candidates.push(dir);
 const roots=platform==='win32'?[env.PROGRAMFILES,env['PROGRAMFILES(X86)']].filter(Boolean).map(d=>p.join(d,'PostgreSQL')):platform==='darwin'?['/opt/homebrew/opt','/usr/local/opt','/Library/PostgreSQL']:['/usr/lib/postgresql','/usr/local/pgsql'];
 for(const base of roots)try{for(const version of dirs(base).filter(d=>/^(?:\d+(?:\.\d+)*|postgresql(?:@\d+)?)$/.test(d)).sort((a,b)=>b.localeCompare(a,undefined,{numeric:true})))candidates.push(p.join(base,version,'bin'))}catch{}
 if(platform!=='win32')candidates.push('/usr/local/pgsql/bin','/usr/bin','/usr/local/bin');
 for(const dir of candidates){const set=make(dir);if(Object.values(set).every(exists))return set}
 return null;
}
export function cleanEnv(env=process.env){
 // Never inherit any PostgreSQL connection settings, password files or remote Supabase variables.
 return Object.fromEntries(Object.entries(env).filter(([k])=>!/^PG/i.test(k)&&!/^SUPABASE/i.test(k)&&!/^DATABASE_URL$/i.test(k)));
}
export function localPsqlArgs(port,user,extra=[]){
 if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid ephemeral port');
 if(!/^tbb_lab_[a-f0-9]{12}$/.test(user))throw Error('Unexpected database user');
 return ['-X','-w','-v','ON_ERROR_STOP=1','-h','127.0.0.1','-p',String(port),'-U',user,'-d','postgres',...extra];
}
export const sequence=Object.freeze([
 ['Minimal local fixtures','tools/tbb08-postgres-fixture.sql'],
 ['Original seller, profile and photo schema','supabase/setup.sql'],
 ['Original conversations and messages','supabase/messages.sql'],
 ['Original notification schema','supabase/notifications.sql'],
 ['Additive sanitized catalog','supabase/staged/tbb02_catalog.sql'],
 ['Notification security controls','supabase/staged/tbb02_notify.sql'],
 ['Restrict raw seller access and message columns','supabase/staged/tbb02_activate.sql'],
 ['Serialized message rate gate','supabase/staged/tbb12_message_rate.sql'],
 ['Photo owner metadata access','supabase/staged/tbb13_photo_owner.sql'],
 ['Original catalog and grants SQL tests','tests/tbb02-catalog.test.sql'],
 ['TBB-08 user isolation and lifecycle SQL tests','tests/tbb08-integration.test.sql'],
 ['TBB-12 sliding-window checks','tests/tbb12-rate.test.sql'],
 ['TBB-18 staged retirement and ownership guard','supabase/staged/tbb18_photo_retirement.sql'],
 ['TBB-18 retirement reference and RLS tests','tests/tbb18-retirement.test.sql']
]);
async function localPort(){
 const srv=createServer();
 await new Promise((resolve,reject)=>{srv.once('error',reject);srv.listen(0,'127.0.0.1',resolve)});
 const port=srv.address().port;await new Promise((resolve,reject)=>srv.close(e=>e?reject(e):resolve()));return port;
}
function run(bin,args,env,timeout=120000){
 const r=spawnSync(bin,args,{env,encoding:'utf8',timeout,maxBuffer:4*1024*1024,windowsHide:true,stdio:['ignore','pipe','pipe']});
 const result={exit:r.status,stdout:r.stdout||'',stderr:r.stderr||''};
 if(r.error)result.error=r.error.message;
 return result;
}
function must(r,name){if(r.exit!==0)throw Error(name+' failed: '+(r.error||r.stderr||r.stdout).slice(-3000));return r}
function normalizeDir(p){const s=realpathSync(p);return process.platform==='win32'?s.toLowerCase():s}
export async function executePg({binaries=discoverPg(),outputDir=path.resolve('tbb08-evidence')}={}){
 const report={stage:'TBB-12',timestamp:new Date().toISOString(),scope:'Disposable local PostgreSQL with minimal Supabase SQL fixtures. Not actual Supabase, Auth/HTTP/storage service/realtime delivery/push/payment.',status:'BLOCKED',database:null,steps:[],sqlAssertions:[],cleanup:null};
 await mkdir(outputDir,{recursive:true});const save=()=>writeFile(path.join(outputDir,'tbb08-postgres-evidence.json'),JSON.stringify(report,null,2)+'\n');
 if(!binaries){report.reason='No complete installed PostgreSQL binary set found; no software download or service creation attempted.';await save();return report}
 let temp,cluster,child,started=false,exited=false,log='',initializationComplete=false;
 const env=cleanEnv();
 const user='tbb_lab_'+randomBytes(6).toString('hex'),password=randomBytes(32).toString('hex');
 const pgEnv={...env,PGPASSWORD:password,PGCONNECT_TIMEOUT:'2'};
 const redact=s=>String(s).replaceAll(password,'<redacted>').replaceAll(temp||'<no-path>','<temporary-directory>');
 const checks=[];
 try{
  temp=await mkdtemp(path.join(os.tmpdir(),'tbb08-pg-'));cluster=path.join(temp,'cluster');
  const pwfile=path.join(temp,'init-password');await writeFile(pwfile,password+'\n',{mode:0o600});
  const initialized=run(binaries.initdb,['-D',cluster,'-U',user,'-A','scram-sha-256','--pwfile',pwfile,'--no-locale','-E','UTF8'],env);
  await rm(pwfile,{force:true});
  must(initialized,'Isolated initdb');initializationComplete=true;
  const port=await localPort();
  // Spawn our own ephemeral cluster. Never start an installed service, bind public IP, or touch an existing database.
  child=spawn(binaries.postgres,['-D',cluster,'-h','127.0.0.1','-p',String(port),'-c','unix_socket_directories=','-c','wal_level=logical'],{env,windowsHide:true,stdio:['ignore','pipe','pipe']});
  child.on('error',e=>{exited=true;log+=e.message});child.on('exit',()=>{exited=true});for(const stream of [child.stdout,child.stderr])stream.on('data',d=>{log=(log+d.toString()).slice(-4000)});
  const psql=extra=>run(binaries.psql,localPsqlArgs(port,user,extra),pgEnv,60000);
  let identity=null;
  for(let i=0;i<60&&!exited;i++){
   const r=psql(['-A','-t','-c',"select current_user||'|'||current_setting('data_directory')"]);
   if(r.exit===0){identity=r.stdout.trim().split('|');break}await delay(250);
  }
  if(!identity)throw Error('Temporary local PostgreSQL did not become ready: '+log.slice(-1000));
  // No schema DDL is sent before proving this is exactly the cluster created above.
  if(identity.length!==2||identity[0]!==user||normalizeDir(identity[1])!==normalizeDir(cluster))throw Error('Refusing unknown PostgreSQL instance');
  started=true;
  report.database=must(psql(['-A','-t','-c','show server_version']),'Version').stdout.trim();
  // The isolated cluster's data directory was verified above. Only these fixed
  // scratch databases may be selected by the rehearsal; credentials stay in memory.
  const allowedDbs=new Set(['postgres','tbb_migration','tbb_recovery']);
  const target=(db)=>{if(!allowedDbs.has(db))throw Error('Unknown disposable database');return ['-h','127.0.0.1','-p',String(port),'-U',user,'-d',db,'-w']};
  const psqlDb=(db,extra)=>run(binaries.psql,['-X','-v','ON_ERROR_STOP=1',...target(db),...extra],pgEnv,60000);
  const backup=(db,file)=>run(binaries.pg_dump,[...target(db),'-Fc','-f',file],pgEnv,60000);
  const restore=(db,file)=>run(binaries.pg_restore,[...target(db),'--exit-on-error',file],pgEnv,60000);
  for(const [name,file] of sequence){
   if(file==='supabase/staged/tbb02_catalog.sql'){
    const rehearsal=await runMigrationRehearsal({root,temp,psqlDb,backup,restore,onPass:name=>checks.push(name)});
    report.steps.push(rehearsal);
    if(rehearsal.status!=='PASS')throw Error('Migration rehearsal failed: '+rehearsal.reason);
   }
   const r=psql(['-f',path.join(root,file)]),status=r.exit===0?'PASS':'FAIL';
   report.steps.push({name,file,status,...(status==='FAIL'?{diagnostic:redact(r.error||r.stderr||r.stdout).slice(-3000)}:{})});
   for(const m of r.stderr.matchAll(/TBB(?:08|12|18)_PASS: ([^\r\n]+)/g))checks.push(m[1].trim());
   if(status==='FAIL')throw Error(name+' did not complete');
  }
  const parallel=await runConcurrency({bin:binaries.psql,args:localPsqlArgs(port,user,['-A','-t','-q']),env:pgEnv,psql,setupFile:path.join(root,'tests/tbb12-concurrency-setup.sql'),onPass:name=>checks.push(name)});
  report.steps.push({name:'TBB-12 different-conversation parallel sender test',...parallel});
  report.sqlAssertions=[...new Set(checks)];
  const expected=58;
  if(report.sqlAssertions.length!==expected)throw Error('Expected '+expected+' named SQL assertions, observed '+report.sqlAssertions.length);
  const count=must(psql(['-A','-t','-c','select count(*) from auth.users;']),'Rollback check').stdout.trim();
  if(count!=='0')throw Error('Synthetic accounts survived rollback');
  report.steps.push({name:'Synthetic test accounts rolled back',status:'PASS'});
  report.status='PASS';
 }catch(e){
  report.status=started?'FAIL':'BLOCKED';report.reason=redact(e.message).slice(-3000);report.sqlAssertions=[...new Set(checks)];
 }finally{
  let stopped=!child;
  if(child&&initializationComplete){
   // Stop only the freshly initialized unique data directory; never force-kill a process tree.
   if(!exited){
    run(binaries.pg_ctl,['-D',cluster,'-m','fast','-w','-t','15','stop'],env,20000);
    for(let i=0;i<40&&!exited;i++)await delay(100);
   }
   const status=run(binaries.pg_ctl,['-D',cluster,'status'],env,10000);
   stopped=exited&&status.exit===3; // pg_ctl status: 3 = server is not running.
  }
  if(stopped){
   if(temp)try{await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:200});report.cleanup='PASS'}catch{report.cleanup='FAIL: could not remove temporary test directory'}
   else report.cleanup='NOT_STARTED';
  }else report.cleanup='FAIL: temporary server did not confirm exit; do not remove its data directory while running';
  if(report.cleanup?.startsWith('FAIL')){report.status='FAIL';report.reason=report.cleanup+(report.reason?' | '+report.reason:'')}
  await save();
 }
 return report;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const outputDir=process.env.TBB_EVIDENCE_DIR?path.resolve(process.env.TBB_EVIDENCE_DIR):path.resolve('tbb08-evidence');
 const r=await executePg({outputDir});
 console.log(JSON.stringify({status:r.status,database:r.database,steps:r.steps.length,assertions:r.sqlAssertions.length,cleanup:r.cleanup,reason:r.reason,evidence:path.join(outputDir,'tbb08-postgres-evidence.json')},null,2));
 process.exitCode=r.status==='PASS'?0:r.status==='BLOCKED'?2:1;
}
