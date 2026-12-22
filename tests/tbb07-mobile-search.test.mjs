import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8');
const css=readFileSync(new URL(html.match(/href="\/(assets\/tbb-main\.[a-f0-9]+\.css)"/)[1],root),'utf8');
const core=readFileSync(new URL(html.match(/data-tbb-bundle="core" src="\/([^"]+)"/)[1],root),'utf8');
test('search guidance is visible, translatable, associated with input, and not confined to placeholder',()=>{
 const search=html.match(/<form class="search" id="shopSearch">([\s\S]*?)<\/form>/)[1];
 assert.match(search,/<input id="pq"[^>]+data-ph="shopSearchLabel"[^>]+aria-describedby="pSearchHint"[^>]+placeholder="Search products"/);
 assert.match(search,/<small id="pSearchHint" class="shop-search-hint" data-i="shopPh">Search by part number, brand or product<\/small>/);
 assert.match(core,/shopSearchLabel:"Buscar productos"/);
 assert.match(core,/shopPh:"Busca por número de pieza, marca o producto"/);
 assert.match(core,/shopSearchLabel:"Search products"/);
 assert.match(core,/shopPh:"Search by part number, brand or product"/);
});
test('narrow search input uses full row and help wraps without clipping',()=>{
 const rule=css.match(/#shopSearch \.shop-search-hint\s*\{([^}]+)\}/)[1];
 assert.match(rule,/flex:0 0 100%/);assert.match(rule,/min-width:0/);
 assert.match(rule,/white-space:normal/);assert.match(rule,/overflow-wrap:anywhere/);
 assert.doesNotMatch(rule,/overflow:hidden|text-overflow:ellipsis|white-space:nowrap|line-clamp/);
 assert.match(css,/@media \(max-width:360px\)\s*\{\s*#shopSearch #pq \{flex:1 1 100%; min-width:0; box-sizing:border-box\}/);
});
