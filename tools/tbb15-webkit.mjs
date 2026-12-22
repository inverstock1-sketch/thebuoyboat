// WebKit engine and mobile viewport emulation; NOT branded Safari, iOS/Android physical hardware.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {startPreview} from './tbb05-preview.mjs';
import {startPwaPreview} from './tbb14-pwa-preview.mjs';
export const expectedWebkit=13;
export const sizes=Object.freeze([[320,740],[390,844],[768,1024],[1440,900]]);
export function permitOrigin(url,origin){
 try{const u=new URL(url);return u.origin===origin||u.protocol==='data:'||u.protocol==='blob:'&&u.origin===origin||u.href==='about:blank'}catch{return false}
}
export async function executeWebkit({webkit,devices}){
 const report={stage:'TBB-15',scope:'Playwright WebKit engine on Linux; mobile emulation and real WK service worker. Not physical devices or branded Safari.',browser:null,status:'BLOCKED',checks:[],screenshots:[],externalResponses:[],pageErrors:[]};
 let browser,preview,pwa,context,pwaContext;
 const check=async(name,fn)=>{console.log('START '+name);try{await fn();report.checks.push({name,status:'PASS'});console.log('PASS '+name)}catch(e){report.checks.push({name,status:'FAIL',reason:String(e.message).slice(0,500)});console.log('FAIL '+name+' '+String(e.message).slice(0,250))}};
 try{
  if(!webkit||!devices?.['iPhone 13'])throw Error('Pinned Playwright WebKit required');
  browser=await webkit.launch({headless:true});report.browser=browser.version();
  preview=await startPreview();
  context=await browser.newContext({...devices['iPhone 13'],viewport:{width:390,height:844},serviceWorkers:'block'});
  const attach=(ctx,origin)=>{
   ctx.on('response',r=>{if(!permitOrigin(r.url(),origin))report.externalResponses.push(new URL(r.url()).origin)});
   ctx.on('page',p=>p.on('pageerror',e=>report.pageErrors.push(String(e.message).slice(0,200))));
  };
  attach(context,preview.origin);
  await context.route('**/*',r=>permitOrigin(r.request().url(),preview.origin)?r.continue():r.abort());
  const page=await context.newPage();page.setDefaultTimeout(7000);
  const nav=async()=>{await page.goto(preview.origin+'/',{waitUntil:'load'});await page.waitForFunction(()=>document.body.innerText.includes('LAB ONLY')&&!!document.querySelector('#pTitle')?.textContent)};
  await nav();
  const click=sel=>page.locator(sel).click();
  for(const [width,height] of sizes)await check('WebKit responsive viewport '+width+'x'+height,async()=>{
   // Desktop-size viewport in this mobile emulation is not a desktop Safari claim.
   await page.setViewportSize({width,height});
   await page.waitForFunction(w=>Math.abs(innerWidth-w)<=2,width);
   const result=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,filter:getComputedStyle(document.querySelector('#pFilterToggle')).display,active:!!document.querySelector('#pTitle')}));
   assert(result.active&&result.scroll<=result.width+2,'Page overflow '+JSON.stringify(result));
   if(width<=820){assert(result.filter!=='none');const toggle=page.locator('#pFilterToggle');if(await toggle.getAttribute('aria-expanded')!=='true')await toggle.click();assert(await page.locator('#pFilterFields').isVisible());await toggle.click();assert(!(await page.locator('#pFilterFields').isVisible()))}
   else assert.equal(result.filter,'none');
   const png=await page.screenshot();assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
   report.screenshots.push({width,height,sha256:createHash('sha256').update(png).digest('hex')});
  });
  await page.setViewportSize({width:320,height:740});
  await check('WebKit bilingual mobile search and touch targets',async()=>{
   for(const width of [320,390]){
    await page.setViewportSize({width,height:844});
    for(const lang of ['es','en']){
     await click('#lang-'+lang);await page.waitForFunction(l=>document.documentElement.lang===l,lang);
     const dims=await page.evaluate(()=>{const input=document.querySelector('#pq'),hint=document.querySelector('#pSearchHint'),form=document.querySelector('#shopSearch'),r=hint.getBoundingClientRect(),f=form.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(hint);
      return {hint:hint.innerText,hintFits:r.height>0&&[...range.getClientRects()].every(x=>x.left>=f.left-1&&x.right<=f.right+1&&x.bottom<=r.bottom+1),linked:input.getAttribute('aria-describedby')==='pSearchHint',touch:['#pq','#shopSearch .btn','#pFilterToggle','#sellProdBtn','#lang-en','#lang-es'].every(sel=>{const b=document.querySelector(sel).getBoundingClientRect();return b.width>=44&&b.height>=44&&b.left>=-1&&b.right<=innerWidth+1}),page:document.documentElement.scrollWidth<=innerWidth+2}});
     assert(dims.hintFits&&dims.linked&&dims.touch&&dims.page,JSON.stringify(dims));
     assert.equal(dims.hint,lang==='en'?'Search by part number, brand or product':'Busca por número de pieza, marca o producto');
    }
   }
  });
  await check('WebKit language preference survives reload',async()=>{await click('#lang-es');await nav();assert.equal(await page.locator('html').getAttribute('lang'),'es');await click('#lang-en')});
  await check('WebKit search empty state and reset',async()=>{await page.locator('#pq').fill('TBB-15-NOT-FOUND');await page.locator('#pgrid [data-shop-reset]').waitFor();await click('#pgrid [data-shop-reset]');assert.equal(await page.locator('#pq').inputValue(),'')});
  await check('WebKit synthetic listing create edit and delete',async()=>{
   const title='Synthetic WebKit TBB15',part='TBB-WK-1501';
   await click('#sellProdBtn');await page.locator('#pTitleIn').waitFor();
   for(const [s,v] of [['#pTitleIn',title],['#pPriceIn','25'],['#pPartIn',part],['#pBrandIn','QA'],['#pDescIn','Lab only']])await page.locator(s).fill(v);
   await page.locator('#pCatIn').selectOption('accesorios');await page.locator('#pCityIn').selectOption('miami');
   await page.locator('#agree_p').check();await page.locator('#prodForm').evaluate(f=>f.requestSubmit());
   await page.waitForFunction(t=>document.querySelector('#pgrid').textContent.includes(t),title);
   await page.locator('#pq').fill(part);await page.locator('#pgrid .card:not(.sold) button[data-popen]').click();await click('#modal [data-edit]');
   await page.locator('#pTitleIn').fill(title+' edited');await page.locator('#agree_p').check();await page.locator('#prodForm').evaluate(f=>f.requestSubmit());
   await page.waitForFunction(t=>document.querySelector('#pgrid').textContent.includes(t),title+' edited');
   await page.locator('#pq').fill(part);await page.locator('#pgrid .card:not(.sold) button[data-popen]').click();
   await click('#modal [data-del]');await page.waitForFunction(()=>!document.querySelector('#pgrid .card:not(.sold)'));
   await nav();assert(!(await page.locator('#pgrid').innerText()).includes(title));
  });
  console.log('WebKit: closing storefront context');await context.close();context=null;console.log('WebKit: starting PWA context');
  pwa=await startPwaPreview();pwaContext=await browser.newContext({...devices['iPhone 13'],serviceWorkers:'allow'});attach(pwaContext,pwa.origin);
  const wp=await pwaContext.newPage();wp.setDefaultTimeout(12000);
  await wp.goto(pwa.origin+'/',{waitUntil:'load'});
  await check('WebKit service worker controls and precaches public shell',async()=>{
   await wp.evaluate(()=>navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}));await wp.waitForFunction(()=>!!navigator.serviceWorker.controller);
   const entries=await wp.evaluate(async()=>{const k=await caches.keys();return (await(await caches.open(k[0])).keys()).map(x=>new URL(x.url).pathname)});
   assert(entries.includes('/')&&pwa.active.every(a=>entries.includes(a)));
  });
  await check('WebKit cache excludes private, authorized and query probes',async()=>{
   const r=await wp.evaluate(async()=>Promise.all([fetch('/api/synthetic-private'),fetch('/?chat=synthetic'),fetch('/',{headers:{Authorization:'Bearer synthetic-only'}})].map(async p=>(await p).text())));
   assert.deepEqual(r,['synthetic-private-marker','synthetic-callback-marker','synthetic-authorized-marker']);
   const cached=await wp.evaluate(async()=>{let ok=true;for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys()){const u=new URL(r.url),t=await(await c.match(r)).text();if(u.search||u.pathname.startsWith('/api/')||/synthetic-(private|callback|authorized)-marker/.test(t))ok=false}}return ok});
   assert(cached);
  });
  await check('WebKit public app and cached page reload offline',async()=>{
   await wp.goto(pwa.origin+'/about/');await wp.waitForFunction(()=>caches.match('/about/').then(Boolean));await wp.goto(pwa.origin+'/');
   await pwa.close();await wp.reload({waitUntil:'load'});assert(await wp.evaluate(()=>!!navigator.serviceWorker.controller&&document.body.innerText.includes('LAB ONLY')&&document.documentElement.scrollWidth<=innerWidth+2));
   await wp.goto(pwa.origin+'/about/',{waitUntil:'load'});assert((await wp.locator('body').innerText()).includes('LAB ONLY'));
  });
  await check('WebKit offline private probes fail and missing stylesheet remains 503',async()=>{
   const result=await wp.evaluate(async()=>{const out=await Promise.all([fetch('/api/synthetic-private'),fetch('/?chat=synthetic'),fetch('/',{headers:{Authorization:'Bearer synthetic-only'}})].map(p=>p.then(()=>false,()=>true)));const css=await fetch('/assets/tbb-main.000000000000.css');return {out,status:css.status,type:css.headers.get('content-type')}});
   assert.deepEqual(result.out,[true,true,true]);assert.equal(result.status,503);assert.match(result.type,/^text\/plain/);
  });
  await check('No external response or unexpected JS error',async()=>{assert.deepEqual(report.externalResponses,[]);assert.deepEqual(report.pageErrors,[])});
  report.status=report.checks.length===expectedWebkit&&report.checks.every(x=>x.status==='PASS')?'PASS':'FAIL';
 }catch(e){report.reason=String(e.message).slice(0,1000);report.status=report.browser?'FAIL':'BLOCKED'}
 finally{console.log('WebKit: checks finished; closing contexts and loopback servers');for(const c of [context,pwaContext,browser])if(c)try{await c.close()}catch{report.status='FAIL'};for(const s of [preview,pwa])if(s)await s.close().catch(()=>{report.status='FAIL'})}
 return report;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const packageEntry=process.env.TBB15_PLAYWRIGHT_ENTRY;
 if(!packageEntry||!path.isAbsolute(packageEntry))throw Error('Absolute temporary Playwright module required');
 const {default:pw}=await import(pathToFileURL(packageEntry).href);
 const report=await executeWebkit(pw);
 console.log(JSON.stringify(report,null,2));process.exitCode=report.status==='PASS'?0:report.status==='BLOCKED'?2:1;
}
