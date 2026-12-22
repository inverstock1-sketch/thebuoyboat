import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8');
const app=readFileSync(new URL(html.match(/data-tbb-bundle="core" src="\/([^"]+)"/)[1],root),'utf8');
const source=app.slice(app.indexOf('function shopNormalize('),app.indexOf('function renderShop(){'));
const items=[
 {id:'a',title:'Bomba hidráulica',brand:'RÁCOR',part:'AB-123/XY',ps:{fits:'Motor 500'},city:'miami'},
 {id:'b',title:'Bomba de agua',brand:'Racor',part:'AB-456/XY',ps:{fits:'Motor 600'},city:'fort'},
 {id:'c',title:'Hélice',brand:'Volvo',part:'AB-XX-123/XY',ps:{fits:'Model 700'},city:'miami'},
 {id:'d',title:'Tapa AB',brand:'Sønder',part:'ZZ-999',ps:{fits:'123'},city:'miami'},
 {id:'e',title:'Bomba 123',brand:'Racor',part:'',ps:{},city:'miami',privatePhone:'123999PRIVATE'}
];
const ctx=vm.createContext({items,ptitle:p=>p.title,psPairs:p=>Object.entries(p.ps||{}),locationName:p=>p.city==='miami'?'Miami, FL':'Fort Lauderdale, FL'});
vm.runInContext(source,ctx);
const match=q=>Array.from(vm.runInContext('items.filter(p=>shopMatches(p,{n:locationName(p)},shopQuery('+JSON.stringify(q)+'))).map(p=>p.id)',ctx));
test('case, accent and extra whitespace tolerant search in either language',()=>{
 assert.deepEqual(match('  BÓMBA   HIDRAULICA '),['a']);
 assert.deepEqual(match('hELIce'),['c']);
 assert.deepEqual(match('racor'),['a','b','e']);
});
test('manufacturer reference can be pasted with hyphens, spaces, slashes or without separators',()=>{
 for(const q of ['AB-123/XY','AB123XY','AB/123-XY','ab_123_xy'])assert.deepEqual(match(q),['a'],q);
});
test('explicit different part number is not inferred from unrelated fragments',()=>{
 assert.deepEqual(match('AB-123/XY-Z'),[]);
 assert.deepEqual(match('AB-123'),['a']); // AB-XX-123 is not the same reference.
 assert.deepEqual(match('AB-123999'),[]);
});
test('mixed brand, reference, city and specification terms work in any order',()=>{
 assert.deepEqual(match('500 RÁCOR Miami bomba'),['a']);
 assert.deepEqual(match('AB123XY racor'),['a']);
 assert.deepEqual(match('Fort 600 Racor'),['b']);
});
test('empty search preserves catalog order; meaningless punctuation yields no results',()=>{
 assert.deepEqual(match(''),['a','b','c','d','e']);
 assert.deepEqual(match('   '),['a','b','c','d','e']);
 assert.deepEqual(match('---'),[]);
});
test('private or unrelated fields cannot be searched; matches do not promise compatibility',()=>{
 assert.deepEqual(match('123999PRIVATE'),[]);
 assert.deepEqual(match('AB123999'),[]);
 assert.match(app,/if\(!shopMatches\(p,c,q\)\)return false/);
 assert.match(app,/if\(sort==="low"\)list\.sort\(\(a,b\)=>a\.price-b\.price\);else if\(sort==="high"\)/);
});
