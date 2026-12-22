import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8');
const app=readFileSync(new URL(html.match(/data-tbb-bundle="core" src="\/([^"]+)"/)[1],root),'utf8');
const css=readFileSync(new URL(html.match(/href="\/(assets\/tbb-main\.[a-f0-9]+\.css)"/)[1],root),'utf8');
const source=app.slice(app.indexOf('function productCardReference('),app.indexOf('function adCard('));
function harness(lang='en'){
 const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 const translations={en:{pPartS:'Model / part #',sold:'Sold',soldNote:'Sold example',shopViewDetails:'View details',conds:{nuevo:'New'},delivs:{pickup:'Local pickup',ship:'Shipping'}},es:{pPartS:'Modelo / N.º de parte',sold:'Vendido',soldNote:'Ejemplo vendido',shopViewDetails:'Ver detalles',conds:{nuevo:'Nuevo'},delivs:{pickup:'Retiro local',ship:'Envío'}}};
 const c=vm.createContext({esc,t:k=>translations[lang][k]||k,city:()=>({r:'mia',n:'Miami'}),ptitle:p=>p.title||'Pump',prodSVG:()=>'<svg/>',picOf:()=>'',badgeTxt:()=>'',fmt:v=>'$'+v,psShort:(p,includeBrand=true)=>includeBrand?p.brand||'':'',canPay:()=>false,dv:p=>p.deliv||'pickup',ownerTag:()=>''});
 vm.runInContext(source,c);
 return {ref:p=>vm.runInContext('productCardReference('+JSON.stringify(p)+')',c),card:p=>vm.runInContext('prodCard('+JSON.stringify(p)+')',c)};
}
test('buyer sees declared brand and manufacturer reference directly on available card without duplicate summary',()=>{
 const s=harness().card({id:'a',title:'Pump',brand:'Racor',part:'AB-123/XY',price:20,cond:'nuevo'});
 assert.match(s,/class="product-brand">Racor</);
 assert.match(s,/class="product-part">Model \/ part #: AB-123\/XY</);
 assert.equal((s.match(/Racor/g)||[]).length,1);
 assert.match(s,/View details/);assert.match(s,/data-popen="a"/);
});
test('brand or reference may be absent; no invented values or unsafe markup',()=>{
 const h=harness();
 assert.equal(h.ref({brand:' ',part:''}),'');
 assert.match(h.ref({part:'REF-42'}),/REF-42/);
 assert.doesNotMatch(h.ref({part:'REF-42'}),/product-brand/);
 const malicious=h.ref({brand:'<script>',part:'" onmouseover="bad'});
 assert(malicious.includes('&lt;script&gt;'));assert(malicious.includes('&quot; onmouseover=&quot;bad'));assert(!malicious.includes('<script>'));
});
test('pickup and shipping are shown as plain seller-declared delivery in EN and ES',()=>{
 assert.match(harness().card({id:'a',price:20,cond:'nuevo'}),/class="product-delivery">Local pickup/);
 assert.match(harness('es').card({id:'a',price:20,cond:'nuevo',brand:'Marca',part:'REF',deliv:'ship'}),/class="product-delivery">Envío/);
 assert.match(harness('es').ref({part:'REF'}),/Modelo \/ N.º de parte: REF/);
});
test('sold examples retain non-interactive historical display, no false purchase path',()=>{
 const sold=harness().card({id:'s',title:'Old pump',brand:'Racor',part:'OLD',price:12,sample:true});
 assert.match(sold,/class="card sold"/);assert.match(sold,/aria-disabled="true"/);assert.doesNotMatch(sold,/data-popen|product-reference|product-delivery|View details/);
});
test('mobile card CSS permits long reference wraps and does not force min-content width',()=>{
 assert.match(css,/#pgrid \.card \.body \{min-width:0;grid-template-columns:minmax\(0,1fr\)\}/);
 assert.match(css,/#pgrid \.product-reference>span \{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere\}/);
 assert.match(app,/function psShort\(p,includeBrand=true\)/);
 assert.match(app,/psShort\(p,false\)/);
});
