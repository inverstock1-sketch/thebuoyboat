import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const html=read('index.html');
const core=read(html.match(/data-tbb-bundle="core" src="\/([^"]+)"/)[1]);
const css=read(html.match(/href="\/(assets\/tbb-main\.[a-f0-9]{12}\.css)"/)[1]);
const ui=read(html.match(/data-tbb-bundle="ui" src="\/([^"]+)"/)[1]);
const code=core.slice(core.indexOf('function shopPriceLimit('),core.indexOf('function waLink('));
const dict=core.slice(core.indexOf('// TBB-04: Florida store copy'),core.indexOf('function renderFreePromo('));
function harness(lang='en',status='ok',on=true){
 const S={lang,cat:'all'},LIVE={on,status},T={en:{},es:{}},TUS={en:{},es:{}},MARKET='mia';
 const els=Object.fromEntries(['pq','pCond','pLoc','pMax','pDeliv','pSort','pCount','pTitle','pStatus','pgrid','pFilterToggle','pFilterLabel','pFilterChevron'].map(x=>['#'+x,{value:'',textContent:'',innerHTML:'',hidden:false,dataset:{},expanded:'false',getAttribute(){return this.expanded}}]));
 const items=[
  {id:'real1',title:'Racor filter',price:50,city:'miami',cat:'filtros',cond:'nuevo',brand:'Racor',part:'2010',sample:false},
  {id:'real2',title:'Free bracket',price:0,city:'miami',cat:'repuestos',cond:'usado',brand:'X',part:'00',sample:false},
  {id:'sold',title:'Racor sample',price:20,city:'miami',cat:'filtros',cond:'nuevo',brand:'Racor',part:'001',sample:true}
 ];
 const ctx=vm.createContext({S,LIVE,T,TUS,SHOP_ONLY:true,MARKET,$:s=>els[s],prods:()=>items,
  city:()=>({n:'Miami, FL'}),shopSubFilters:()=>({}),dv:()=> 'pickup',ptitle:p=>p.title,psPairs:()=>[],
  soldLast:l=>l,soldBtn:()=>'',prodCard:p=>p.id,t:k=>TUS[lang][k]??T[lang][k]??({pTitle:'Products',cats:{filtros:'Filters'},emptyProd:'No results',reset:'Clear filters'})[k]});
 vm.runInContext(dict+'\n'+code,ctx);
 return {els,S,LIVE,ctx,run:()=>vm.runInContext('renderShop()',ctx),sync:()=>vm.runInContext('syncShopFilters()',ctx)};
}
test('initial document defaults to the existing USA store, has Florida metadata and preserves feature sections',()=>{
 assert.match(html,/<html lang="en">/);assert.match(html,/<body class="shop-only usa-only us">/);
 assert.match(html,/<div id="viewShop">/);assert.match(html,/<div id="viewBoats" hidden>/);
 assert.match(html,/<div id="viewRent" hidden>/);assert.match(html,/<div id="viewBiz" hidden>/);
 assert.match(html,/<meta name="description" content="[^"]*South Florida/);assert.match(html,/<meta property="og:locale" content="en_US">/);
 assert.match(core,/const USA_ONLY=true;/);assert.match(core,/const SHOP_ONLY=true;/);
 assert.match(html,/href="https:\/\/tienda\.thebuoyboat\.com"/);
 assert.equal(JSON.parse(read('manifest.webmanifest')).lang,'en');
});
test('filter controls are associated with a labelled panel; responsive CSS preserves the desktop filter controls',()=>{
 assert.match(html,/id="pFilterToggle"[^>]*aria-expanded="false" aria-controls="pFilterFields"/);
 assert.match(html,/id="pFilterFields"/);
 for(const id of ['pSub','pBrandF','pCond','pLoc','pMax','pDeliv','pSort']){assert(html.includes('for="'+id+'"'));assert(html.includes('id="'+id+'"'))}
 assert.match(css,/\.filter-toggle \{display:none\}/);
 assert.match(css,/@media \(max-width:820px\)\{[\s\S]*?\.filter-toggle\[aria-expanded="false"\]\+\.shop-filter-fields \{display:none\}/);
 assert.match(core,/if\(el.id==="pFilterToggle"\)/);
});
test('live results count available listings separately from sold examples',()=>{
 const h=harness();h.run();
 assert.equal(h.els['#pCount'].textContent,'2 available listings · 1 sold example');
 assert.equal(h.els['#pStatus'].hidden,true);
 assert.equal(h.els['#pgrid'].innerHTML,'real1real2sold');
});
test('unverified inventory is labelled and connection status is visible',()=>{
 const h=harness('es','error',false);h.run();
 assert.equal(h.els['#pCount'].textContent,'2 anuncios mostrados · 1 ejemplo vendido');
 assert.match(h.els['#pStatus'].textContent,/no disponible/);assert(!h.els['#pStatus'].hidden);
 h.LIVE.on=true;h.LIVE.status='loading';h.run();assert.match(h.els['#pStatus'].textContent,/Conectando/);
 h.LIVE.status='ok';h.run();assert.match(h.els['#pCount'].textContent,/disponibles/);assert(h.els['#pStatus'].hidden);
});
test('zero maximum price filters to zero-price listings rather than disabling the price filter',()=>{
 const h=harness();h.els['#pMax'].value='0';h.run();
 assert.equal(h.els['#pgrid'].innerHTML,'real2');assert.equal(h.els['#pCount'].textContent,'1 available listing');
 h.els['#pMax'].value='';h.run();assert.equal(h.els['#pgrid'].innerHTML,'real1real2sold');
});
test('part-number search and no-result reset affordance',()=>{
 const h=harness();h.els['#pq'].value='2010';h.run();assert.equal(h.els['#pgrid'].innerHTML,'real1');
 h.els['#pq'].value='no-such-item';h.run();assert.match(h.els['#pgrid'].innerHTML,/data-shop-reset/);assert.match(core,/el.hasAttribute\("data-shop-reset"\)/);
});
test('filter button changes label in both languages and exposes expanded state',()=>{
 for(const [lang,closed,opened] of [['en','Filters','Hide filters'],['es','Filtros','Ocultar filtros']]){
  const h=harness(lang);h.sync();assert.equal(h.els['#pFilterLabel'].textContent,closed);h.els['#pFilterToggle'].expanded='true';h.sync();assert.equal(h.els['#pFilterLabel'].textContent,opened);
 }
});
test('purchase labels only promise buy-now for products eligible for existing payment integration, CTA focuses search',()=>{
 assert.match(core,/<small>\$\{canPay\(p\)\?t\("buyNow"\):t\("shopViewDetails"\)\}<\/small>/);
 assert.match(ui,/getElementById\("shopSearch"\)\.scrollIntoView/);
 assert.match(ui,/getElementById\("pq"\)\.focus/);
 assert.match(html,/href="#shopSearch" id="dsShopBtn"/);
});
