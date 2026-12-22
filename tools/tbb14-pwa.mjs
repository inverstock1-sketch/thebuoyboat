// Actual Chromium service worker lifecycle and storage privacy. No live network.
import {mkdtemp,mkdir,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {discoverBrowser,withBrowser} from './tbb06-browser.mjs';
import {startPwaPreview} from './tbb14-pwa-preview.mjs';
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const wait=async(fn,label)=>{for(let i=0;i<100;i++){try{if(await fn())return}catch{}await delay(100)}throw Error(label)};
export async function executePwa({browser=discoverBrowser(),out=path.resolve('tbb14-pwa-evidence.json')}={}){
 const report={stage:'TBB-14',scope:'Chromium real service worker; isolated loopback static application; no physical device',status:'BLOCKED',checks:[],browser:null};
 let temp,preview;
 try{
  if(!browser)throw Error('No installed browser executable');
  temp=await mkdtemp(path.join(os.tmpdir(),'tbb14-pwa-'));const profile=path.join(temp,'profile');await mkdir(profile);
  preview=await startPwaPreview();const {origin,active}=preview;
  await withBrowser(browser,profile,async cdp=>{
   report.browser=(await cdp.send('Browser.getVersion')).product;
   const {targetId}=await cdp.send('Target.createTarget',{url:'about:blank'});
   const {sessionId}=await cdp.send('Target.attachToTarget',{targetId,flatten:true});
   const send=(method,params={})=>cdp.send(method,params,sessionId);
   const evaluate=async(expression)=>{const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result?.value};
   const check=async(name,fn)=>{try{await fn();report.checks.push({name,status:'PASS'})}catch(e){report.checks.push({name,status:'FAIL',reason:e.message.slice(0,300)})}};
   await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
   await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true,screenWidth:390,screenHeight:844});
   const nav=async(url)=>{await evaluate('window.__tbb14Previous=true');const r=await send('Page.navigate',{url});assert(!r.errorText,r.errorText);await wait(()=>evaluate('!window.__tbb14Previous && document.readyState==="complete" && location.origin+location.pathname==='+JSON.stringify(url)+' && document.body.innerText.includes("LAB ONLY")'),'LAB navigation did not finish')};
   await nav(origin+'/');
   await check('Real service worker installs and takes control',async()=>{
    assert(await evaluate('isSecureContext && "serviceWorker" in navigator'));
    await evaluate('navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(()=>true)');
    await wait(()=>evaluate('!!navigator.serviceWorker.controller'),'Worker did not control page');
   });
   await check('Only public shell and active assets precached',async()=>{
    const keys=await evaluate('caches.keys()');assert.equal(keys.length,1);assert(/^buoyboat-/.test(keys[0]));
    const cached=await evaluate('(async()=>{const c=await caches.open((await caches.keys())[0]);return (await c.keys()).map(x=>new URL(x.url).pathname)})()');
    assert(cached.includes('/'));for(const asset of active)assert(cached.includes(asset),asset+' absent from cache');
   });
   await check('Private API, synthetic authorization and callback never enter cache',async()=>{
    const markers=await evaluate(`Promise.all([fetch('/api/synthetic-private'),fetch('/?chat=synthetic'),fetch('/',{headers:{Authorization:'Bearer synthetic-only'}})]).then(rs=>Promise.all(rs.map(r=>r.text())))`);
    assert.deepEqual(markers,['synthetic-private-marker','synthetic-callback-marker','synthetic-authorized-marker']);
    const cached=await evaluate(`(async()=>{const out=[];for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys()){const response=await c.match(r);out.push({url:r.url,text:(await response.clone().text()).includes('synthetic-private-marker')||(await response.clone().text()).includes('synthetic-authorized-marker')||(await response.clone().text()).includes('synthetic-callback-marker')})}}return out})()`);
    assert(cached.every(x=>!new URL(x.url).search&&!new URL(x.url).pathname.startsWith('/api/')&&!x.text));
   });
   await check('Public information page cached while online',async()=>{await nav(origin+'/about/');await wait(()=>evaluate("caches.match('/about/').then(Boolean)"),'About page not cached');await nav(origin+'/')});
   await check('Offline reload preserves responsive public app shell',async()=>{
    await evaluate('window.__tbb14Previous=true');await preview.close();await send('Page.reload',{ignoreCache:false});
    await wait(()=>evaluate('!window.__tbb14Previous && document.body.innerText.includes("LAB ONLY") && !!document.querySelector("#pTitle")'),'Offline public app failed');
    assert(await evaluate('document.documentElement.scrollWidth<=innerWidth+2'),'Offline mobile overflow');
    assert(await evaluate('!!navigator.serviceWorker.controller'),'Offline document not controlled');
   });
   await check('Offline request for uncached app asset returns 503, not HTML',async()=>{
    const r=await evaluate(`fetch('/assets/tbb-main.000000000000.css').then(async r=>({status:r.status,type:r.headers.get('Content-Type'),body:await r.text()}))`);
    assert.equal(r.status,503);assert.match(r.type,/^text\/plain/);assert(!r.body.includes('<html'));
   });
   await check('Offline private and query-string requests fail closed',async()=>{
    const r=await evaluate(`Promise.all([fetch('/api/synthetic-private'),fetch('/?chat=synthetic'),fetch('/',{headers:{Authorization:'Bearer synthetic-only'}})].map(p=>p.then(()=>false,()=>true)))`);
    assert.deepEqual(r,[true,true,true]);
   });
   await check('Previously cached public information remains accessible offline',async()=>{await nav(origin+'/about/');assert(await evaluate('location.pathname==="/about/"'))});
   report.status=report.checks.length===8&&report.checks.every(x=>x.status==='PASS')?'PASS':'FAIL';
  });
 }catch(e){report.reason=e.message.slice(0,1000);report.status=report.browser?'FAIL':'BLOCKED'}
 finally{if(preview)await preview.close().catch(()=>{});if(temp)try{await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:200})}catch{report.status='FAIL';report.cleanup='FAIL'}await writeFile(out,JSON.stringify(report,null,2)+'\n')}
 return report;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const r=await executePwa({out:process.env.TBB14_EVIDENCE||path.resolve('tbb14-pwa-evidence.json')});console.log(JSON.stringify(r,null,2));process.exitCode=r.status==='PASS'?0:r.status==='BLOCKED'?2:1;
}
