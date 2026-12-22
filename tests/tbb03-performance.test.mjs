import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root));
const html=read('index.html').toString();
const hashes=JSON.parse(read('tests/tbb03-photo-checksums.json'));
const bundles=[...html.matchAll(/(?:href|src)="\/(assets\/tbb-(?:main|app|ui)\.([a-f0-9]{12})\.(?:js|css))"/g)];
const core=read(bundles.find(x=>x[1].includes('tbb-app'))[1]).toString();
const hash=b=>createHash('sha256').update(b).digest('hex');
test('all three versioned bundles exist with matching fingerprints, without duplicate analytics',()=>{
 assert.equal(bundles.length,3);
 for(const [,path,expected] of bundles)assert.equal(hash(read(path)).slice(0,12),expected);
 assert.equal((html.match(/gc\.zgo\.at\/count\.js/g)||[]).length,1);
});
test('all 14 original demo photos resolve to exact independent assets and lazy markup',()=>{
 assert.equal(hashes.length,14);
 assert.equal(new Set(hashes.map(p=>p.id)).size,14);
 assert(!html.includes('data:image/jpeg;base64,')&&!core.includes('data:image/jpeg;base64,'));
 for(const p of hashes){assert.equal(hash(read(p.path)),p.sha256);assert.equal(read(p.path).length,p.size);assert(core.includes('"/'+p.path+'"'))}
 assert.match(core,/<img src="\$\{SAMPLE_PHOTOS\[b.id\]\}" alt="\$\{esc\(b.title\)\}" loading="lazy" decoding="async">/);
});
test('classic deferred scripts retain dependency order and no module conversion',()=>{
 const order=['<script defer src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2">','<script defer data-tbb-bundle="core"','<script defer data-tbb-bundle="ui"'];
 let pos=-1;
 for(const tag of order){const i=html.indexOf(tag);assert(i>pos);pos=i}
 assert(!/type="module"/.test(html));
});
function harness(){
 const handlers={},entries=new Map(),deleted=[],preload=[],requests=[];
 let online=true,networkStatus=200;
 const origin='https://test.invalid';
 const key=k=>new URL(typeof k==='string'?k:k.url,origin).href;
 function response(body,status=200,type='text/plain'){
  const r=new Response(body,{status,headers:{'Content-Type':type}});
  Object.defineProperty(r,'type',{value:'basic'});
  return r;
 }
 const cache={
  async addAll(paths){for(const p of paths){preload.push(p);entries.set(key(p),response(p,200,p==='/'?'text/html':'text/plain'))}},
  async match(k){return entries.get(key(k))?.clone()},
  async put(k,r){entries.set(key(k),r)}
 };
 const self={location:{origin},addEventListener(name,fn){handlers[name]=fn},skipWaiting:async()=>{},clients:{claim:async()=>{}}};
 const caches={open:async()=>cache,keys:async()=>['buoyboat-v5','buoyboat-v6','buoyboat-v7','buoyboat-v8','buoyboat-v9','buoyboat-v10','buoyboat-v11','buoyboat-v12','unrelated'],delete:async k=>{deleted.push(k)}};
 const fetch=async(k,opts)=>{requests.push([key(k),opts]);if(!online)throw Error('offline');return response('network',networkStatus)};
 vm.runInNewContext(read('sw.js').toString(),{self,caches,fetch,URL,Response,Promise});
 return {preload,entries,deleted,requests,offline(){online=false},status(n){networkStatus=n},response,key,async event(name){let pending;handlers[name]({waitUntil(p){pending=p}});await pending},request(path,mode='same-origin',method='GET'){let result;handlers.fetch({request:{url:key(path),mode,method},respondWith(p){result=p}});return result}};
}
test('install precaches all essential assets but not demo JPEGs; activation only deletes older app caches',async()=>{
 const h=harness();await h.event('install');await h.event('activate');
 for(const p of h.preload)assert(p==='/'||existsSync(new URL(p.slice(1),root)),p);
 assert.deepEqual(h.deleted,['buoyboat-v5','buoyboat-v6','buoyboat-v7','buoyboat-v8','buoyboat-v9','buoyboat-v10','buoyboat-v11']);
 for(const b of bundles)assert(h.preload.includes('/'+b[1]));
 assert(!h.preload.some(p=>p.includes('tbb-demo')));
});
test('versioned assets cache first; new photos fetch once and subsequently work offline',async()=>{
 const h=harness();await h.event('install');
 assert.equal((await h.request('/'+bundles[0][1])).status,200);assert.equal(h.requests.length,0);
 const photo='/'+hashes[0].path;
 assert.equal(await (await h.request(photo)).text(),'network');assert.equal(h.requests.length,1);
 h.offline();assert.equal(await (await h.request(photo)).text(),'network');assert.equal(h.requests.length,1);
});
test('navigation network first, cached by path; missing offline asset is never HTML',async()=>{
 const h=harness();await h.event('install');
 assert.equal(await(await h.request('/privacy/?v=1','navigate')).text(),'network');
 assert.equal(h.requests[0][1].cache,'no-cache');
 h.offline();assert.equal(await(await h.request('/privacy/?v=2','navigate')).text(),'network');
 assert.equal(await(await h.request('/new/','navigate')).text(),'/');
 const missing=await h.request('/assets/missing.js');assert.equal(missing.status,503);assert.match(missing.headers.get('Content-Type'),/^text\/plain/);
});
test('cross-origin and non-GET requests not intercepted; unsuccessful responses not cached',async()=>{
 const h=harness();
 assert.equal(h.request('https://other.invalid/'),undefined);assert.equal(h.request('/','same-origin','POST'),undefined);
 h.status(404);assert.equal((await h.request('/missing.css')).status,404);
 h.offline();assert.equal((await h.request('/missing.css')).status,503);
});
