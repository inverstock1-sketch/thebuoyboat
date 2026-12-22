// TBB-11 — automated acceptance (including TBB-06/07/09 regression) for the isolated LOCAL preview using installed Chrome/Edge.
// Node 24+, no npm dependencies, no remote service, no personal browser profile.
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdtemp, readFile, writeFile, mkdir, rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {startPreview} from './tbb05-preview.mjs';

const delay=ms=>new Promise(r=>setTimeout(r,ms));
export const viewports=Object.freeze([
 {width:320,height:740,mobile:true},{width:390,height:844,mobile:true},
 {width:768,height:1024,mobile:false},{width:1440,height:900,mobile:false}
]);
export function discoverBrowser({platform=process.platform,env=process.env,exists=existsSync}={}){
 const candidates=[];
 if(env.TBB_BROWSER_PATH){if(!path.isAbsolute(env.TBB_BROWSER_PATH)&&!path.win32.isAbsolute(env.TBB_BROWSER_PATH))throw Error('TBB_BROWSER_PATH must be an absolute local executable path');return exists(env.TBB_BROWSER_PATH)?env.TBB_BROWSER_PATH:null}
 if(platform==='win32')for(const base of [env.PROGRAMFILES,env['PROGRAMFILES(X86)'],env.LOCALAPPDATA].filter(Boolean))candidates.push(path.win32.join(base,'Google','Chrome','Application','chrome.exe'),path.win32.join(base,'Microsoft','Edge','Application','msedge.exe'));
 else if(platform==='darwin')candidates.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/Applications/Chromium.app/Contents/MacOS/Chromium');
 else candidates.push('/usr/bin/google-chrome-stable','/usr/bin/google-chrome','/opt/google/chrome/chrome','/usr/bin/microsoft-edge-stable','/usr/bin/microsoft-edge','/usr/lib/chromium/chromium','/usr/bin/chromium-browser');
 return candidates.find(exists)||null;
}
export function allowedPageRequest(value,origin){
 try{const u=new URL(value);return !u.username&&!u.password&&(u.origin===origin||(u.protocol==='data:')||(u.protocol==='about:'&&u.href==='about:blank'))}catch{return false}
}
export function verdict(checks,hasBrowser=true){
 return !hasBrowser?'BLOCKED':checks.length===0?'BLOCKED':checks.every(x=>x.status==='PASS')?'PASS':'FAIL';
}
export const launchArgs=(profile)=>[
 '--headless=new','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,
 '--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-component-update','--disable-sync',
 '--disable-extensions','--disable-default-apps','--disable-domain-reliability','--disable-quic','--no-proxy-server',
 '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost',
 '--window-size=1440,900','about:blank'
];
async function waitFor(fn,description,ms=10000){
 const end=Date.now()+ms;let last;
 do{try{const v=await fn();if(v)return v}catch(e){last=e}await delay(100)}while(Date.now()<end);
 throw Error(description+(last?': '+last.message:' timed out'));
}
function assert(ok,description){if(!ok)throw Error(description)}
export class CDP{
 constructor(ws){this.ws=ws;this.id=0;this.pending=new Map();this.listeners=new Map();
  ws.addEventListener('message',e=>{let m;try{m=JSON.parse(e.data)}catch{return}
   if(m.id){const p=this.pending.get(m.id);if(!p)return;this.pending.delete(m.id);clearTimeout(p.timer);m.error?p.reject(Error(m.error.message)):p.resolve(m.result||{});return}
   for(const f of this.listeners.get(m.method)||[])try{f(m.params||{},m.sessionId)}catch{}
  });
  ws.addEventListener('close',()=>{for(const p of this.pending.values()){clearTimeout(p.timer);p.reject(Error('Browser debug connection closed'))}this.pending.clear()});
 }
 static async connect(url){
  const ws=new WebSocket(url);
  await new Promise((ok,no)=>{const timer=setTimeout(()=>no(Error('Browser connection timed out')),5000);ws.addEventListener('open',()=>{clearTimeout(timer);ok()},{once:true});ws.addEventListener('error',()=>{clearTimeout(timer);no(Error('Browser connection failed'))},{once:true})});
  return new CDP(ws);
 }
 on(method,fn){const old=this.listeners.get(method)||[];old.push(fn);this.listeners.set(method,old)}
 send(method,params={},sessionId){
  const id=++this.id;return new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>{this.pending.delete(id);reject(Error(method+' timed out'))},10000);
   this.pending.set(id,{resolve,reject,timer});try{this.ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}))}catch(e){clearTimeout(timer);this.pending.delete(id);reject(e)}
  })
 }
 close(){try{this.ws.close()}catch{}}
}
export async function withBrowser(browser,profile,work){
 const child=spawn(browser,launchArgs(profile),{stdio:['ignore','ignore','pipe'],windowsHide:true});
 let detail='',error=null,exit=false;
 child.on('error',e=>{error=e;exit=true});child.on('exit',()=>exit=true);
 child.stderr.on('data',d=>{detail=(detail+d.toString()).slice(-1500)});
 let cdp=null;
 try{
  const [port,browserPath]=await waitFor(async()=>{
   if(exit)throw Error(error?.message||'Browser process exited');
   try{const [p,route]=String(await readFile(path.join(profile,'DevToolsActivePort'),'utf8')).trim().split(/\r?\n/);if(/^\d{1,5}$/.test(p)&&+p>0&&+p<=65535&&/^\/devtools\/browser\/[a-zA-Z0-9-]+$/.test(route))return [+p,route]}catch{}
  },'Temporary browser startup',15000);
  cdp=await CDP.connect('ws://127.0.0.1:'+port+browserPath);
  return await work(cdp);
 }catch(e){throw Error(e.message+(detail?' | browser diagnostic: '+detail.replaceAll(profile,'<temporary-profile>'):''))}
 finally{
  if(cdp){try{await cdp.send('Browser.close')}catch{}cdp.close()}
  for(let i=0;i<20&&!exit;i++)await delay(100);
  if(!exit){try{child.kill()}catch{}for(let i=0;i<20&&!exit;i++)await delay(100)}
 }
}
const title='TBB LAB TEST PART';
const editedTitle='TBB LAB TEST PART UPDATED';
const part='TBB-LAB-601';
export async function executeBrowser({browser=discoverBrowser(),outputDir=path.resolve('tbb06-evidence'),screenshots=false}={}){
 const report={stage:'TBB-11',timestamp:new Date().toISOString(),scope:'Isolated loopback UI; synthetic fixture; Chromium emulation, not real mobile devices or backend',checks:[],pageErrors:[],blockedExternalOrigins:[],externalResponses:[],screenshots:[],browser:null,status:'BLOCKED'};
 let temp,preview,started=false;
 await mkdir(outputDir,{recursive:true});
 const save=async()=>writeFile(path.join(outputDir,'tbb06-browser-evidence.json'),JSON.stringify(report,null,2)+'\n');
 if(!browser){report.reason='No installed Chrome/Edge/Chromium executable detected. No download attempted.';await save();return report}
 try{
  temp=await mkdtemp(path.join(os.tmpdir(),'tbb06-browser-'));
  const profile=path.join(temp,'profile');await mkdir(profile);
  // Small original synthetic PNG fixture; no personal or live data.
  const fixture=path.join(temp,'lab-fixture.png');
  await writeFile(fixture,Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAAIklEQVR4nGNUKprDQA3ARBVTRg0aNWjUoFGDRg0aNYgiAADJNgFgRvPqrwAAAABJRU5ErkJggg==','base64'));
  preview=await startPreview();
  await withBrowser(browser,profile,async cdp=>{
   started=true;const version=await cdp.send('Browser.getVersion');report.browser=version.product;
   const {targetId}=await cdp.send('Target.createTarget',{url:'about:blank'});
   const {sessionId}=await cdp.send('Target.attachToTarget',{targetId,flatten:true});
   const send=(m,p={})=>cdp.send(m,p,sessionId);
   const check=async(name,fn)=>{
    try{const evidence=await fn();report.checks.push({name,status:'PASS',...(evidence===undefined?{}:{evidence})})}
    catch(e){report.checks.push({name,status:'FAIL',error:e.message})}
   };
   const skip=(name,reason)=>report.checks.push({name,status:'SKIP',reason});
   const evalPage=async expression=>{
    const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text||'UI script error');
    return r.result?.value;
   };
   const wait=async(expression,label)=>waitFor(()=>evalPage(expression),label);
   const click=async(selector)=>{assert(await evalPage(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return false;e.click();return true})()`),'Missing control '+selector)};
   const set=async(selector,value,event='input')=>assert(await evalPage(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e)return false;e.value=${JSON.stringify(value)};e.dispatchEvent(new Event(${JSON.stringify(event)},{bubbles:true}));return e.value===${JSON.stringify(value)}})()`),'Cannot set '+selector);
   const text=async selector=>evalPage(`document.querySelector(${JSON.stringify(selector)})?.textContent||''`);
   const visible=async selector=>evalPage(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});return !!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'})()`);
   const screenshot=async name=>{if(!screenshots)return;const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});const file=name+'.png';await writeFile(path.join(outputDir,file),Buffer.from(r.data,'base64'));report.screenshots.push(file)};
   cdp.on('Fetch.requestPaused',(p,sid)=>{if(sid!==sessionId)return;const url=p.request.url,allowed=allowedPageRequest(url,preview.origin);
    if(!allowed){try{const o=new URL(url).origin;if(!report.blockedExternalOrigins.includes(o))report.blockedExternalOrigins.push(o)}catch{}}
    send(allowed?'Fetch.continueRequest':'Fetch.failRequest',{requestId:p.requestId,...(allowed?{}:{errorReason:'BlockedByClient'})}).catch(()=>{})
   });
   cdp.on('Network.responseReceived',(p,sid)=>{if(sid!==sessionId)return;if(!allowedPageRequest(p.response.url,preview.origin)){try{report.externalResponses.push(new URL(p.response.url).origin)}catch{}}});
   cdp.on('Runtime.exceptionThrown',(p,sid)=>{if(sid===sessionId){const e=p.exceptionDetails;report.pageErrors.push((e.exception?.description||e.text||'Page error').slice(0,500))}});
   cdp.on('Page.javascriptDialogOpening',(_,sid)=>{if(sid===sessionId)send('Page.handleJavaScriptDialog',{accept:false}).catch(()=>{})});
   await send('Page.enable');await send('DOM.enable');await send('Runtime.enable');await send('Network.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*',requestStage:'Request'}]});
   await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
   const nav=async pathname=>{
    // The app can change the hash, so compare origin+path, not hash.
    // A temporary marker ensures a same-path refresh really navigated.
    await evalPage('window.__tbbQaOldDocument=true');
    const same=await evalPage('location.origin+location.pathname')===preview.origin+pathname;
    const r=same?await send('Page.reload',{ignoreCache:true}):await send('Page.navigate',{url:preview.origin+pathname});
    assert(!r.errorText,'Navigation failed: '+r.errorText);
    await wait(`document.readyState==="complete" && !window.__tbbQaOldDocument && location.origin+location.pathname===${JSON.stringify(preview.origin+pathname)} && document.body.innerText.includes("LAB ONLY")`,'page load '+pathname);
   };
   await nav('/');
   await check('Initial catalog, lab banner, production unavailable and original store',async()=>{
    await wait('document.documentElement.lang==="en" && !!document.querySelector("#pTitle")?.textContent','English catalog rendered');
    const p=await text('#pStatus');assert(/live catalog unavailable/i.test(p),'Expected live-catalog unavailable message');
    assert(await visible('#viewShop'),'Store is not visible');assert(!(await visible('#viewBoats')),'Reserved boats view visible');
    assert(await evalPage('document.body.innerText.includes("LAB ONLY")'),'Lab banner missing');
    assert(await evalPage('!!document.querySelector(".logo svg")'),'Original logo missing');
    return {title:await evalPage('document.title'),catalog:p};
   });
   for(const v of viewports)await check('Viewport '+v.width+' × '+v.height+(v.mobile?' touch emulation':''),async()=>{
    await send('Emulation.setDeviceMetricsOverride',{width:v.width,height:v.height,deviceScaleFactor:1,mobile:v.mobile,screenWidth:v.width,screenHeight:v.height});
    await send('Emulation.setTouchEmulationEnabled',{enabled:v.mobile,maxTouchPoints:1});
    await delay(250);
    const dims=await evalPage('({width:innerWidth,docWidth:document.documentElement.scrollWidth,height:innerHeight})');
    assert(dims.docWidth<=dims.width+2,'Horizontal page overflow: '+JSON.stringify(dims));
    if(v.width<=820){
     assert(await visible('#pFilterToggle'),'Mobile filter toggle invisible');
     if(await evalPage('document.querySelector("#pFilterToggle").getAttribute("aria-expanded")')==='true')await click('#pFilterToggle');
     assert(!(await visible('#pFilterFields')),'Collapsed filters visible');
     await click('#pFilterToggle');assert(await visible('#pFilterFields'),'Expanded filters not visible');
     await click('#pFilterToggle');
    }else{assert(!(await visible('#pFilterToggle')),'Desktop filter toggle should be hidden');assert(await visible('#pFilterFields'),'Desktop filters missing')}
    await screenshot('viewport-'+v.width);
    return dims;
   });
   await check('Bilingual search guidance fits 320 and 390 px screens',async()=>{
    const evidence=[];
    try{
     for(const v of viewports.filter(x=>x.width<=390)){
      await send('Emulation.setDeviceMetricsOverride',{width:v.width,height:v.height,deviceScaleFactor:1,mobile:true,screenWidth:v.width,screenHeight:v.height});
      await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
      for(const lang of ['en','es']){
       await click('#lang-'+lang);await wait('document.documentElement.lang==='+JSON.stringify(lang),'language '+lang);
       const result=await evalPage(`(()=>{
        const input=document.querySelector('#pq'),hint=document.querySelector('#pSearchHint'),form=document.querySelector('#shopSearch');
        if(!input||!hint||!form)return null;
        const rect=hint.getBoundingClientRect(),fr=form.getBoundingClientRect(),ir=input.getBoundingClientRect(),st=getComputedStyle(input),hs=getComputedStyle(hint);
        const range=document.createRange();range.selectNodeContents(hint);
        const lines=[...range.getClientRects()];
        const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
        ctx.font=st.font || [st.fontStyle,st.fontWeight,st.fontSize,st.fontFamily].join(' ');
        const usable=input.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight);
        return {language:document.documentElement.lang,hint:hint.textContent.trim(),placeholder:input.placeholder,
         linked:input.getAttribute('aria-describedby')==='pSearchHint',
         hintFits:rect.height>0&&hs.display!=='none'&&hint.scrollWidth<=hint.clientWidth+1&&hint.scrollHeight<=hint.clientHeight+1&&lines.length>0&&lines.every(r=>r.left>=fr.left-1&&r.right<=fr.right+1&&r.top>=rect.top-1&&r.bottom<=rect.bottom+1),
         inputFits:ir.left>=fr.left-1&&ir.right<=fr.right+1&&ctx.measureText(input.placeholder).width<=usable+1,
         pageFits:document.documentElement.scrollWidth<=innerWidth+2,
         touchFits:['#pq','#shopSearch .btn','#pFilterToggle','#sellProdBtn','#lang-en','#lang-es'].every(sel=>{const e=document.querySelector(sel);if(!e)return false;const r=e.getBoundingClientRect();return r.height>=44&&r.width>=44&&r.left>=-1&&r.right<=innerWidth+1})};
       })()`);
       assert(result,'Search guidance missing');
       assert(result.linked&&result.hintFits&&result.inputFits&&result.pageFits&&result.touchFits,'Clipped search guidance at '+v.width+' '+lang+': '+JSON.stringify(result));
       assert(result.hint===(lang==='en'?'Search by part number, brand or product':'Busca por número de pieza, marca o producto'),'Incorrect translated help text');
       assert(result.placeholder===(lang==='en'?'Search products':'Buscar productos'),'Incorrect compact placeholder');
       evidence.push({width:v.width,...result});
       await screenshot('search-'+v.width+'-'+lang);
      }
     }
     return evidence;
    }finally{
     await click('#lang-en');
     await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false,screenWidth:1440,screenHeight:900});
     await send('Emulation.setTouchEmulationEnabled',{enabled:false,maxTouchPoints:1});
    }
   });
   await check('EN / ES toggle and persistence',async()=>{
    await click('#lang-es');assert(await evalPage('document.documentElement.lang==="es"'),'Spanish toggle failed');
    await nav('/');await wait('document.documentElement.lang==="es" && !!document.querySelector("#pTitle")?.textContent','Spanish persistence');
    await click('#lang-en');assert(await evalPage('document.documentElement.lang==="en"'),'English toggle failed');
   });
   await check('Search empty state, reset and sold examples',async()=>{
    await set('#pq','TBB-NO-RESULT-061');await wait('!!document.querySelector("#pgrid [data-shop-reset]")','empty state reset button');
    await click('#pgrid [data-shop-reset]');assert(await evalPage('document.querySelector("#pq").value===""'),'Reset did not clear query');
    assert(await evalPage('document.querySelectorAll("#pgrid .card.sold").length>0'),'Sold example missing');
    assert(await evalPage('!document.querySelector("#pgrid .card.sold [data-popen]")'),'Sold example opens purchase details');
   });
   let created=false;
   await check('Synthetic local listing with image and explicit non-publication notice',async()=>{
    await click('#sellProdBtn');await wait('!document.querySelector("#prodForm").hidden && !document.querySelector("#pTitleIn").disabled','local product form');
    await set('#pCatIn','accesorios','change');await set('#pTitleIn',title);await set('#pPriceIn','24.5');await set('#pCityIn','miami','change');await set('#pPartIn',part);await set('#pBrandIn','TBB QA');await set('#pDescIn','Synthetic laboratory listing, not real inventory');
    const root=(await send('DOM.getDocument')).root.nodeId;const {nodeId}=await send('DOM.querySelector',{nodeId:root,selector:'#pPhotoIn'});assert(nodeId,'Photo input not found');
    await send('DOM.setFileInputFiles',{nodeId,files:[fixture]});
    assert(await evalPage('document.querySelector("#agree_p").checked=true;document.querySelector("#prodForm").checkValidity()'),'Fixture form invalid');
    await evalPage('document.querySelector("#prodForm").requestSubmit();true');
    await wait(`document.querySelector("#pgrid")?.textContent.includes(${JSON.stringify(title)})`,'local product creation');
    created=true;const notice=await text('#toast');assert(/only in this local preview/i.test(notice),'Expected local-only save notification');
    const img=await evalPage(`[...document.querySelectorAll("#pgrid .card")].find(e=>e.textContent.includes(${JSON.stringify(title)}))?.querySelector("img")?.getAttribute("src")||""`);assert(img.startsWith('data:image/jpeg;base64,'),'Local photo missing');
    await screenshot('synthetic-listing');
    const meta=await evalPage(`(()=>{const c=[...document.querySelectorAll("#pgrid .card:not(.sold)")].find(e=>e.textContent.includes(${JSON.stringify(title)}));return c?{brand:c.querySelector(".product-brand")?.textContent,part:c.querySelector(".product-part")?.textContent,delivery:c.querySelector(".product-delivery")?.textContent}:null})()`);
    assert(meta?.brand==='TBB QA'&&meta?.part?.includes(part)&&meta?.delivery?.trim(),'Product identity or declared delivery missing from card');
    try{
     await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true,screenWidth:390,screenHeight:844});
     await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
     await click('#lang-es');
     await wait('document.documentElement.lang==="es"','Spanish listing metadata');
     const fits=await evalPage(`(()=>{const card=[...document.querySelectorAll("#pgrid .card:not(.sold)")].find(e=>e.textContent.includes(${JSON.stringify(title)}));if(!card)return false;const ref=card.querySelector(".product-reference"),part=card.querySelector(".product-part");if(!ref||!part)return false;card.scrollIntoView({block:"center"});const r=card.getBoundingClientRect(),rg=document.createRange();rg.selectNodeContents(part);return part.textContent.includes("Modelo / N.º de parte")&&ref.scrollWidth<=ref.clientWidth+1&&[...rg.getClientRects()].every(x=>x.left>=r.left-1&&x.right<=r.right+1)&&document.documentElement.scrollWidth<=innerWidth+2})()`);
     assert(fits,'Bilingual product card reference clipped at 390 px');
     await screenshot('product-reference-390-es');
    }finally{
     await click('#lang-en');
     await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false,screenWidth:1440,screenHeight:900});
     await send('Emulation.setTouchEmulationEnabled',{enabled:false,maxTouchPoints:1});
    }
    return {notice,meta};
   });
   if(created){
    await check('Search by part number, price limit and own detail',async()=>{
     await set('#pq',part);assert(await evalPage('document.querySelectorAll("#pgrid .card:not(.sold)").length===1'),'Part-number lookup failed');
     await set('#pq','tbblab601');assert(await evalPage('document.querySelectorAll("#pgrid .card:not(.sold)").length===1'),'Compact part-number lookup failed');
     await set('#pq','601 QA TBB');assert(await evalPage('document.querySelectorAll("#pgrid .card:not(.sold)").length===1'),'Reordered brand and part lookup failed');
     await set('#pq','TBB-LAB-601X');assert(await evalPage('document.querySelectorAll("#pgrid .card:not(.sold)").length===0'),'Different part number incorrectly matched');
     await set('#pq',part);
     await set('#pMax','0');assert(await evalPage('document.querySelectorAll("#pgrid .card:not(.sold)").length===0'),'Zero max price did not filter paid listing');
     await click('#pgrid [data-shop-reset]');await set('#pq',part);
     await click('#pgrid .card:not(.sold) button[data-popen]');
     assert(await evalPage(`!document.querySelector("#scrim").hidden && document.querySelector("#modal").textContent.includes(${JSON.stringify(part)})`),'Detail did not show part number');
     assert(await evalPage('!document.querySelector("#ppBtns")'),'Unexpected checkout in local preview');
    });
    await check('Edit local synthetic listing',async()=>{
     if(!(await visible('#modal [data-edit]'))){await set('#pq',part);await click('#pgrid .card:not(.sold) button[data-popen]')}
     await click('#modal [data-edit]');await wait(`document.querySelector("#pTitleIn").value===${JSON.stringify(title)}`,'edit prefill');
     await set('#pTitleIn',editedTitle);await evalPage('document.querySelector("#agree_p").checked=true;document.querySelector("#prodForm").requestSubmit();true');
     await wait(`document.querySelector("#pgrid").textContent.includes(${JSON.stringify(editedTitle)})`,'edited local listing');
    });
    await check('Remove synthetic listing and reload',async()=>{
     await set('#pq',part);await click('#pgrid .card:not(.sold) button[data-popen]');await click('#modal [data-del]');
     await wait('!document.querySelector("#pgrid .card:not(.sold)")','local delete');
     await nav('/');await wait('document.querySelector("#pTitle")?.textContent','catalog reload');
     assert(!(await evalPage(`document.querySelector("#pgrid").textContent.includes(${JSON.stringify(title)})`)),'Deleted entry returned after reload');
    });
   }else for(const name of ['Search by part number, price limit and own detail','Edit local synthetic listing','Remove synthetic listing and reload'])skip(name,'Synthetic listing creation did not finish');
   await check('Information page routes in isolated laboratory',async()=>{
    for(const page of ['/about/','/contact/','/terms/','/privacy/','/returns/','/guides/']){
     await nav(page);await wait('document.body.innerText.includes("LAB ONLY")','lab banner '+page);
    }return {routes:6};
   });
   await check('No external page-response traffic or unexpected JS exceptions',async()=>{
    assert(report.externalResponses.length===0,'External network responses observed');
    assert(report.pageErrors.length===0,'JavaScript exceptions: '+report.pageErrors.join(' | '));
    return {blockedOrigins:report.blockedExternalOrigins};
   });
   await cdp.send('Target.closeTarget',{targetId}).catch(()=>{});
  });
  report.status=verdict(report.checks,started);
 }catch(e){report.status=started?'FAIL':'BLOCKED';report.reason=e.message.slice(0,1800)}
 finally{if(preview)await preview.close().catch(()=>{});if(temp)try{await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:200})}catch{report.cleanupWarning='Temporary browser profile could not be removed automatically. Review the operating system temporary folder.';if(report.status==='PASS')report.status='FAIL'}await save()}
 return report;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const outputDir=process.env.TBB_EVIDENCE_DIR?path.resolve(process.env.TBB_EVIDENCE_DIR):path.resolve('tbb06-evidence');
 const r=await executeBrowser({outputDir,screenshots:process.argv.includes('--screenshots')});
 console.log(JSON.stringify({status:r.status,browser:r.browser,checks:r.checks.length,passed:r.checks.filter(x=>x.status==='PASS').length,evidence:path.join(outputDir,'tbb06-browser-evidence.json'),reason:r.reason},null,2));
 process.exitCode=r.status==='PASS'?0:r.status==='BLOCKED'?2:1;
}
