// Actual browser interface -> local Supabase. No service role, real users, external notifications, or payment.
import assert from 'node:assert/strict';
import {randomBytes,createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {ORIGIN,localPublicConfig} from './tbb13-supabase.mjs';
import {permitLiveRequest,startLivePreview} from './tbb17-live-preview.mjs';
export const checks=Object.freeze([
 'Actual seller signup and private profile through UI',
 'Actual buyer and outsider signup and profile through UI',
 'Seller UI password login after logout',
 'Seller publishes synthetic listing with uploaded image through UI',
 'Anonymous browser reads catalog and photo without private profile fields',
 'Buyer sees listing with no owner edit/delete controls',
 'Buyer creates private chat and submits message through UI',
 'Seller reads private message and replies through UI',
 'Buyer receives reply in open chat via Realtime',
 'Outsider inbox excludes private chat',
 'Seller edits listing; independent browser sees updated listing',
 'Seller deletes listing; independent browser no longer sees it and old public photo is unavailable',
 'Rejected synthetic listing save retires its newly uploaded Storage photo',
 'Account switch clears private UI, old messages and ownership flags',
 'No external HTTP responses or unexpected page JavaScript errors'
]);
export function disposable(env=process.env){
 return env.GITHUB_ACTIONS==='true'&&env.RUNNER_ENVIRONMENT==='github-hosted'&&env.GITHUB_REPOSITORY==='inverstock1-sketch/thebuoyboat'&&env.GITHUB_REF==='refs/heads/tbb/florida-development'&&env.TBB13_DISPOSABLE==='yes';
}
export async function executeLive({chromium,config,sdkPath,executablePath,evidenceFile}){
 if(!disposable())throw Error('Hosted disposable CI only');
 const r={stage:'TBB-20',scope:'Actual Chrome + local Supabase services, synthetic browser signup, profile, publication, chat and logout. No production access.',commit:process.env.GITHUB_SHA,status:'BLOCKED',checks:[],blockedExternal:0,externalResponses:0,pageErrors:0,apiResponses:{},apiHttpStatus:{},screenshots:[]};
 let browser,preview,substep=null;const contexts=[];
 const trace=label=>{substep=label;console.log('TBB17 detail: '+label)};
 const save=()=>writeFile(evidenceFile,JSON.stringify(r,null,2)+'\n');
 const note=async(i,fn)=>{
  substep=null;console.log('START '+checks[i]);
  try{await fn();r.checks.push({name:checks[i],status:'PASS'});console.log('PASS '+checks[i])}
  catch(e){r.checks.push({name:checks[i],status:'FAIL',reason:e?.name==='TimeoutError'?'Browser wait timed out':e?.name==='AssertionError'?'Acceptance assertion failed':'Browser or service error',substep});console.log('FAIL '+checks[i]);await save();throw e}
  await save();
 };
 const id=randomBytes(6).toString('hex'),title='TBB17 synthetic '+id,part='TBB17-'+id,message='QA private '+id,reply='QA reply '+id,privateAddress='123 Lab Only '+id;
 const creds=Object.fromEntries(['seller','buyer','outsider'].map(role=>[role,{email:'tbb17-'+role+'-'+id+'@example.com',password:'Q!'+randomBytes(18).toString('hex'),name:'QA '+role+' '+id,phone:'+1 305 555 010'+({seller:1,buyer:2,outsider:3}[role])}]));
 const loc=(p,s)=>p.locator(s);
 const click=(p,s)=>loc(p,s).click();
 const fill=(p,s,v)=>loc(p,s).fill(v);
 const hidden=p=>p.waitForFunction(()=>document.querySelector('#scrim').hidden);
 const ready=p=>p.waitForFunction(()=>LIVE.sb&&LIVE.on&&LIVE.status==='ok');
 const shot=async(p,name)=>{const b=await p.screenshot();assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');r.screenshots.push({name,sha256:createHash('sha256').update(b).digest('hex')})};
 async function newPage(){
  const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});contexts.push(c);
  await c.route('**/*',route=>{if(permitLiveRequest(route.request().url(),preview.origin))return route.continue();r.blockedExternal++;return route.abort()});
  c.on('response',res=>{if(!permitLiveRequest(res.url(),preview.origin))r.externalResponses++;else if(new URL(res.url()).origin===ORIGIN){const service=new URL(res.url()).pathname.split('/')[1];r.apiResponses[service]=(r.apiResponses[service]||0)+1;const status=service+':'+res.status();r.apiHttpStatus[status]=(r.apiHttpStatus[status]||0)+1}});
  const p=await c.newPage();p.setDefaultTimeout(12000);p.setDefaultNavigationTimeout(20000);p.on('pageerror',()=>r.pageErrors++);
  return p;
 }
 async function nav(p,query=''){const target=preview.origin+'/'+query+'#tienda';if(p.url()===target)await p.reload({waitUntil:'load'});else await p.goto(target,{waitUntil:'load'});await ready(p)}
 async function auth(p,role,up){
  const a=creds[role];
  try{
  trace('auth '+role+' navigate and wait for catalog');await nav(p,up?'?registro=1':'?login=1');
  trace('auth '+role+' wait for visible auth form');await loc(p,'#authForm').waitFor();assert.equal(await loc(p,'[data-au][aria-selected=true]').getAttribute('data-au'),up?'up':'in');
  trace('auth '+role+' fill form and submit');await fill(p,'#auEmail',a.email);await fill(p,'#auPass',a.password);await click(p,'#auGo');
  trace('auth '+role+' await authenticated session');await p.waitForFunction(()=>!!LIVE.uid);
  if(!up){trace('auth login ready');await p.waitForFunction(()=>LIVE.status==='ok'&&profileOK());await hidden(p);return}
  trace('auth '+role+' wait for visible profile form');await loc(p,'#acctForm').waitFor();await fill(p,'#aFull',a.name);await fill(p,'#aPhone',a.phone);
  if(role==='seller'){
   for(const [sel,v] of [['#dobD','01'],['#dobM','01'],['#dobY','1980']])await loc(p,sel).selectOption(v);
   await fill(p,'#aAddr',privateAddress);await fill(p,'#aCity','Miami');await fill(p,'#aState','FL');await fill(p,'#aZip','33101');await fill(p,'#aCountry','United States');await fill(p,'#aName','QA marine seller');
  }
  trace('auth '+role+' submit profile and verify readiness');await click(p,'#acctForm button[type=submit]');await p.waitForFunction(s=>s?sellerOK():profileOK(),role==='seller');await hidden(p);await ready(p);
  }catch(e){
   r.authDiagnostic=await p.evaluate(()=>({liveStatus:typeof LIVE==='object'?LIVE.status:'missing',liveOn:typeof LIVE==='object'&&LIVE.on,authenticated:typeof LIVE==='object'&&!!LIVE.uid,modalKind:document.querySelector('#modal')?.dataset.kind||'',scrimHidden:document.querySelector('#scrim')?.hidden,authFormPresent:!!document.querySelector('#authForm'),profileFormPresent:!!document.querySelector('#acctForm'),authTab:document.querySelector('[data-au][aria-selected="true"]')?.dataset.au||'',queryLogin:new URL(location.href).searchParams.has('login'),querySignup:new URL(location.href).searchParams.has('registro'),toastVisible:!document.querySelector('#toast')?.hidden,authMessagePresent:!!document.querySelector('#auMsg')?.textContent})).catch(()=>null);
   throw e;
  }
 }
 async function menu(p,k){await click(p,'#acctBtn');await click(p,'#acctMenu [data-menu="'+k+'"]')}
 async function logout(p){await menu(p,'out');await p.waitForFunction(()=>!LIVE.uid&&!LIVE.priv&&!LIVE.me&&MSG.convs.length===0);await hidden(p);await ready(p)}
 async function find(p,expected=title,refresh=false){if(refresh)await nav(p);await fill(p,'#pq',part);await p.waitForFunction(t=>document.querySelector('#pgrid').textContent.includes(t),expected)}
 async function detail(p){await hidden(p);await click(p,'#pgrid .card:not(.sold) button[data-popen]')}
 async function send(p,text){await fill(p,'#chatIn',text);await click(p,'#chatForm button[type=submit]');await p.waitForFunction(t=>document.querySelector('#chatList')?.textContent.includes(t),text)}
 async function inbox(p){await menu(p,'msgs');await loc(p,'#modal[data-kind="msgs"]').waitFor()}
 try{
  const catalog=await fetch(ORIGIN+'/rest/v1/seller_catalog?select=id,data&limit=5000',{headers:{apikey:config.key,Authorization:'Bearer '+config.key},redirect:'error',signal:AbortSignal.timeout(10000)});
  r.catalogPreflightHttp=catalog.status;assert.equal(catalog.status,200);assert(Array.isArray(await catalog.json()));
  preview=await startLivePreview({config,sdkPath});browser=await chromium.launch({executablePath,headless:true});r.browser=browser.version();r.status='FAIL';
  const seller=await newPage(),buyer=await newPage(),outsider=await newPage(),anon=await newPage();
  let sellerId,anonPhoto;
  await note(0,async()=>{await auth(seller,'seller',true);sellerId=await seller.evaluate(()=>LIVE.uid);assert(sellerId);assert(await seller.evaluate(()=>sellerOK()));await shot(seller,'seller-ready')});
  await note(1,async()=>{await auth(buyer,'buyer',true);await auth(outsider,'outsider',true);const ids=await Promise.all([buyer,outsider].map(p=>p.evaluate(()=>LIVE.uid)));assert.equal(new Set([sellerId,...ids]).size,3)});
  await note(2,async()=>{await logout(seller);await auth(seller,'seller',false);assert.equal(await seller.evaluate(()=>LIVE.uid),sellerId)});
  await note(3,async()=>{
   await click(seller,'#sellProdBtn');await loc(seller,'#pTitleIn').waitFor();
   for(const [s,v] of [['#pTitleIn',title],['#pPriceIn','25'],['#pPartIn',part],['#pBrandIn','QA'],['#pDescIn','Synthetic marine accessory']])await fill(seller,s,v);
   await loc(seller,'#pCatIn').selectOption('accesorios');await loc(seller,'#pCityIn').selectOption('miami');
   const png=await seller.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#235b81';x.fillRect(0,0,32,32);return c.toDataURL('image/png').split(',')[1]});
   await loc(seller,'#pPhotoIn').setInputFiles({name:'synthetic.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
   await loc(seller,'#agree_p').check();await loc(seller,'#prodForm').evaluate(f=>f.requestSubmit());
   await seller.waitForFunction(t=>LIVE.me?.products.some(p=>p.title===t&&p.photos?.some(a=>a.a)),title);await find(seller);
  });
  await note(4,async()=>{
   await nav(anon);await find(anon);await detail(anon);
   assert(!(await loc(anon,'#modal').innerText()).includes(privateAddress));
   assert(!(await loc(anon,'#modal').innerText()).includes(creds.seller.phone));
   const photo=await anon.evaluate(()=>[...document.querySelectorAll('#modal img')].find(x=>x.src.startsWith(SUPA.url+'/storage/v1/object/public/photos/'))?.src);
   assert(photo&&photo.startsWith(ORIGIN+'/storage/v1/object/public/photos/'));anonPhoto=photo;
   await anon.waitForFunction(url=>[...document.images].some(x=>x.src===url&&x.complete&&x.naturalWidth>0),photo);
   await shot(anon,'anonymous-listing');await click(anon,'#modal [data-close]');await hidden(anon);
  });
  await note(5,async()=>{await find(buyer,title,true);await detail(buyer);assert.equal(await loc(buyer,'#modal [data-edit],#modal [data-del]').count(),0);await loc(buyer,'#modal [data-msg]').waitFor()});
  await note(6,async()=>{await click(buyer,'#modal [data-msg]');await send(buyer,message)});
  await note(7,async()=>{await nav(seller);await seller.waitForFunction(m=>MSG.convs.some(c=>c.last_body===m),message);await inbox(seller);await click(seller,'#modal [data-conv]');await seller.waitForFunction(m=>document.querySelector('#chatList')?.textContent.includes(m),message);await send(seller,reply)});
  await note(8,async()=>{await buyer.waitForFunction(m=>document.querySelector('#chatList')?.textContent.includes(m),reply,{timeout:20000});await shot(buyer,'buyer-private-chat')});
  await note(9,async()=>{await nav(outsider);await inbox(outsider);assert.equal(await loc(outsider,'#modal [data-conv]').count(),0);assert(!(await loc(outsider,'#modal').innerText()).includes(message));assert.equal(await outsider.evaluate(()=>MSG.convs.length),0)});
  await note(10,async()=>{
   try{
    trace('close seller chat');await click(seller,'#modal [data-close]');await hidden(seller);
    trace('seller search original');await find(seller);
    trace('open own product');await detail(seller);
    trace('open editor');await click(seller,'#modal [data-edit]');await seller.waitForFunction(()=>S.edit?.kind==='products');
    trace('fill edited title');await fill(seller,'#pTitleIn',title+' edited');await loc(seller,'#agree_p').check();
    trace('validate editor form');const invalid=await loc(seller,'#prodForm').evaluate(f=>[...f.elements].filter(x=>x.willValidate&&!x.validity.valid).map(x=>x.id||x.name||x.tagName));r.invalidEditFields=invalid;assert.deepEqual(invalid,[]);
    trace('submit actual form');await loc(seller,'#prodForm').evaluate(f=>f.requestSubmit());
    trace('wait for saved listing and editor exit');await seller.waitForFunction(t=>!S.edit&&LIVE.me?.products.some(p=>p.title===t+' edited'),title,{timeout:20000});
    trace('verify seller catalog after save');await find(seller,title+' edited');
    trace('refresh independent browser');await find(anon,title+' edited',true);
    trace('open independent edited listing');await detail(anon);
    trace('verify retained photo loaded');await anon.waitForFunction(url=>[...document.querySelectorAll('#modal img')].some(x=>x.src===url&&x.complete&&x.naturalWidth>0),anonPhoto);
    await click(anon,'#modal [data-close]');await hidden(anon);
   }catch(e){
    r.editDiagnostic=await seller.evaluate(({title,part})=>({authenticated:!!LIVE.uid,liveStatus:LIVE.status,editor:!!S.edit,formVisible:!document.querySelector('#prodForm').hidden,formTitleMatches:document.querySelector('#pTitleIn').value===title+' edited',formPartMatches:document.querySelector('#pPartIn').value===part,originalInPrivate:!!LIVE.me?.products.some(p=>p.title===title),updatedInPrivate:!!LIVE.me?.products.some(p=>p.title===title+' edited'),updatedInCatalog:LIVE.prods.some(p=>p.title===title+' edited'),productPartMatches:LIVE.prods.some(p=>p.part===part),modalKind:document.querySelector('#modal').dataset.kind,scrimHidden:document.querySelector('#scrim').hidden,toastVisible:!document.querySelector('#toast').hidden}),{title,part}).catch(()=>null);
    throw e;
   }
  });
  await note(11,async()=>{
   trace('delete via seller UI');await detail(seller);await click(seller,'#modal [data-del]');
   await seller.waitForFunction(t=>!!LIVE.me&&!LIVE.me.products.some(p=>p.title===t+' edited')&&!LIVE.prods.some(p=>p.title===t+' edited'),title);
   trace('verify independent catalog');await nav(anon);await fill(anon,'#pq',part);
   await anon.waitForFunction(t=>!LIVE.prods.some(p=>p.title===t+' edited')&&!document.querySelector('#pgrid').textContent.includes(t),title);
   trace('verify removed photo is no longer publicly served');
   const photo=new URL(anonPhoto);assert.equal(photo.origin,ORIGIN);assert.match(photo.pathname,/^\/storage\/v1\/object\/public\/photos\/[a-f0-9]{32}\.jpg$/);assert(!photo.search&&!photo.hash);
   const deadline=Date.now()+12000;
   do{
    const res=await fetch(photo,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(4000)});
    r.retiredPhotoHttp=res.status;await res.arrayBuffer();
    if([400,404].includes(res.status))break;
    assert.equal(res.status,200);
    await new Promise(resolve=>setTimeout(resolve,300));
   }while(Date.now()<deadline);
   assert([400,404].includes(r.retiredPhotoHttp),'Old public photo still accessible');
  });
  await note(12,async()=>{
   // Inject only a deterministic rejection of one synthetic seller upsert.
   // The upload, public read and retirement RPC/Storage calls are real.
   const failedTitle=title+' rejected',failedPart=part+'-REJECT';
   trace('open new synthetic listing form');await click(seller,'#sellProdBtn');await loc(seller,'#pTitleIn').waitFor();
   for(const [sel,value] of [['#pTitleIn',failedTitle],['#pPriceIn','25'],['#pPartIn',failedPart],['#pBrandIn','QA'],['#pDescIn','Synthetic failed publication']])await fill(seller,sel,value);
   await loc(seller,'#pCatIn').selectOption('accesorios');await loc(seller,'#pCityIn').selectOption('miami');
   const png=await seller.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#874f23';x.fillRect(0,0,32,32);return c.toDataURL('image/png').split(',')[1]});
   await loc(seller,'#pPhotoIn').setInputFiles({name:'synthetic-rejected.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
   await loc(seller,'#agree_p').check();
   const exact=url=>url.origin===ORIGIN&&url.pathname==='/rest/v1/sellers';
   let photoUrl=null,rejected=0,probeFailed=false;
   const inject=async route=>{
    const req=route.request();
    if(req.method()!=='POST')return route.fallback();
    let body;try{body=req.postDataJSON()}catch{return route.fallback()}
    const item=(Array.isArray(body)?body:[body]).flatMap(x=>Array.isArray(x?.data?.products)?x.data.products:[]).find(x=>x.title===failedTitle&&x.part===failedPart);
    if(!item)return route.fallback();
    rejected++;
    try{
     assert(Array.isArray(item.photos));const uploaded=item.photos.filter(f=>typeof f?.a==='string'&&/^[a-f0-9]{32}$/.test(f.a));
     assert.equal(uploaded.length,1);
     photoUrl=ORIGIN+'/storage/v1/object/public/photos/'+uploaded[0].a+'.jpg';
     const before=await fetch(photoUrl,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(4000)});
     r.failedUploadBeforeHttp=before.status;assert.equal(before.status,200);
     const bytes=Buffer.from(await before.arrayBuffer());assert.equal(bytes.subarray(0,2).toString('hex'),'ffd8');
    }catch(e){probeFailed=true}
    return route.fulfill({status:403,headers:{'access-control-allow-origin':preview.origin,'content-type':'application/json'},body:JSON.stringify({code:'42501',message:'Synthetic listing write rejected by test'})});
   };
   await seller.route(exact,inject);
   try{
    trace('submit and reject only synthetic catalog write');
    const response=seller.waitForResponse(res=>exact(new URL(res.url()))&&res.request().method()==='POST'&&res.status()===403);
    await loc(seller,'#prodForm').evaluate(f=>f.requestSubmit());await response;
    assert.equal(rejected,1);assert(!probeFailed&&photoUrl);
    await seller.waitForFunction(t=>!!LIVE.me&&!LIVE.me.products.some(p=>p.title===t),failedTitle);
    trace('verify only newly uploaded photograph disappears');
    const deadline=Date.now()+12000;
    do{
     const res=await fetch(photoUrl,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(4000)});
     r.failedUploadAfterHttp=res.status;await res.arrayBuffer();
     if([400,404].includes(res.status))break;
     assert.equal(res.status,200);
     await new Promise(resolve=>setTimeout(resolve,300));
    }while(Date.now()<deadline);
    assert([400,404].includes(r.failedUploadAfterHttp),'Failed publication photo still accessible');
    await nav(anon);assert(await anon.evaluate(t=>!LIVE.prods.some(p=>p.title===t),failedTitle));
   }finally{await seller.unroute(exact,inject)}
  });
  await note(13,async()=>{await logout(seller);assert.equal(await seller.evaluate(()=>document.querySelector('#modal').textContent),'');await auth(seller,'outsider',false);await inbox(seller);assert.equal(await loc(seller,'#modal [data-conv]').count(),0);const body=await seller.locator('body').innerText();assert(!body.includes(message)&&!body.includes(privateAddress)&&!body.includes(reply));assert(await seller.evaluate(()=>!LIVE.owner&&!LIVE.prods.some(p=>p.mine)))});
  await note(14,async()=>{assert.equal(r.externalResponses,0);assert.equal(r.pageErrors,0);for(const k of ['auth','rest','storage'])assert(r.apiResponses[k]>0)});
  r.status='PASS';
 }catch(e){r.reason=e?.name==='TimeoutError'?'Browser wait timed out':e?.name==='AssertionError'?'Acceptance assertion failed':'Browser or service initialization/operation failed'}
 finally{for(const c of contexts)try{await c.close()}catch{r.status='FAIL'};if(browser)try{await browser.close()}catch{r.status='FAIL'};if(preview)try{await preview.close()}catch{r.status='FAIL'};await save()}
 return r;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 if(!disposable())throw Error('Disposable runner required');
 const [statusFile,evidenceFile,entry,sdkPath,executablePath]=process.argv.slice(2);
 if(![statusFile,evidenceFile,entry,sdkPath,executablePath].every(p=>p&&path.isAbsolute(p)))throw Error('Absolute runner paths required');
 const config=localPublicConfig(await readFile(statusFile,'utf8')), {default:pw}=await import(pathToFileURL(entry).href);
 const r=await executeLive({chromium:pw.chromium,config,sdkPath,executablePath,evidenceFile});process.exitCode=r.status==='PASS'?0:1;
}
