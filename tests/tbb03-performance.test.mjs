import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root));
const html=read('index.html').toString();
const hashes=JSON.parse(read('tests/tbb03-photo-checksums.json'));
const bundles=[...html.matchAll(/(?:href|src)="\/(assets\/tbb-(?:main|app|ui|retirement)\.([a-f0-9]{12})\.(?:js|css))"/g)];
const core=read(bundles.find(x=>x[1].includes('tbb-app'))[1]).toString();
const hash=b=>createHash('sha256').update(b).digest('hex');
test('all four versioned bundles exist with matching fingerprints, without duplicate analytics',()=>{
 assert.equal(bundles.length,4);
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
 const order=['<script defer src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2">','<script defer data-tbb-bundle="core"','<script defer data-tbb-bundle="retirement"','<script defer data-tbb-bundle="ui"'];
 let pos=-1;
 for(const tag of order){const i=html.indexOf(tag);assert(i>pos);pos=i}
 assert(!/type="module"/.test(html));
});
function harness(){
 const handlers={},entries=new Map(),deleted=[],preload=[],requests=[];
 let online=true,networkStatus=200,networkHeaders={},redirected=false,installing=false;
 const origin='https://test.invalid';
 const key=k=>new URL(typeof k==='string'?k:k.url,origin).href;
 function response(body,status=200,type='text/plain'){
  const r=new Response(body,{status,headers:{'Content-Type':type,...networkHeaders}});
  Object.defineProperty(r,'type',{value:'basic'});Object.defineProperty(r,'redirected',{value:redirected});
  return r;
 }
 const cache={
  async addAll(paths){for(const p of paths){const pathname=new URL(p.url).pathname;assert.equal(p.credentials,'omit');preload.push(pathname);entries.set(key(p),response(pathname,200,pathname==='/'?'text/html':'text/plain'))}},
  async match(k){return entries.get(key(k))?.clone()},
  async put(k,r){if(installing)preload.push(new URL(k.url).pathname);entries.set(key(k),r)}
 };
 const self={location:{origin},addEventListener(name,fn){handlers[name]=fn},skipWaiting:async()=>{},clients:{claim:async()=>{}}};
 const caches={open:async()=>cache,keys:async()=>['buoyboat-v5','buoyboat-v6','buoyboat-v7','buoyboat-v8','buoyboat-v9','buoyboat-v10','buoyboat-v11','buoyboat-v12','buoyboat-v13','buoyboat-v14','buoyboat-v15','buoyboat-v16','unrelated'],delete:async k=>{deleted.push(k)}};
 const fetch=async(k,opts)=>{if(installing){assert.equal(k.credentials,'omit');return response(new URL(k.url).pathname,networkStatus)}requests.push([key(k),opts]);if(!online)throw Error('offline');return response('network',networkStatus)};
 vm.runInNewContext(read('sw.js').toString(),{self,caches,fetch,URL,Response,Request,Promise});
 return {preload,entries,deleted,requests,offline(){online=false},status(n){networkStatus=n},headers(v){networkHeaders=v},redirect(v){redirected=v},response,key,async event(name){installing=name==='install';let pending;handlers[name]({waitUntil(p){pending=p}});try{await pending}finally{installing=false}},request(path,mode='same-origin',method='GET',headers={}){let result;handlers.fetch({request:{url:key(path),mode,method,headers:new Headers(headers)},respondWith(p){result=p}});return result}};
}
test('install precaches all essential assets but not demo JPEGs; activation only deletes older app caches',async()=>{
 const h=harness();await h.event('install');await h.event('activate');
 for(const p of h.preload)assert(p==='/'||existsSync(new URL(p.slice(1),root)),p);
 assert.deepEqual(h.deleted,['buoyboat-v5','buoyboat-v6','buoyboat-v7','buoyboat-v8','buoyboat-v9','buoyboat-v10','buoyboat-v11','buoyboat-v12','buoyboat-v13','buoyboat-v14','buoyboat-v15','buoyboat-v16']);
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
test('public navigation is network first without credentials; offline known page is cached',async()=>{
 const h=harness();await h.event('install');
 assert.equal(await(await h.request('/privacy/','navigate')).text(),'network');
 assert.equal(h.requests[0][1].cache,'no-cache');assert.equal(h.requests[0][1].credentials,'omit');
 h.offline();assert.equal(await(await h.request('/privacy/','navigate')).text(),'network');
 assert.equal(await(await h.request('/terms/','navigate')).text(),'/');
 const missing=await h.request('/assets/tbb-app.000000000000.js');assert.equal(missing.status,503);assert.match(missing.headers.get('Content-Type'),/^text\/plain/);
});
test('auth callbacks, query strings, unknown pages and requests with auth are neither intercepted nor cached',async()=>{
 const h=harness();await h.event('install');const before=h.entries.size;
 for(const url of ['/?code=synthetic','/?chat=synthetic','/privacy/?v=2','/api/private','/new/','/assets/private.json'])assert.equal(h.request(url,'navigate'),undefined);
 assert.equal(h.request('/assets/private.json'),undefined);
 assert.equal(h.request('/'+bundles[0][1],'same-origin','GET',{Authorization:'Bearer synthetic'}),undefined);
 assert.equal(h.entries.size,before);assert.equal(h.requests.length,0);
});
test('cross-origin and non-GET requests not intercepted; unsuccessful responses not cached',async()=>{
 const h=harness();const photo='/'+hashes[0].path;
 assert.equal(h.request('https://other.invalid/'),undefined);assert.equal(h.request('/','same-origin','POST'),undefined);
 h.status(404);assert.equal((await h.request(photo)).status,404);
 h.offline();assert.equal((await h.request(photo)).status,503);
});
test('private, no-store, credential-varying and redirected responses never enter the runtime cache',async()=>{
 for(const headers of [{'Cache-Control':'public, no-store'},{'Cache-Control':'private'},{'Cache-Control':'no-cache="Set-Cookie"'},{Vary:'Accept-Encoding, Cookie'},{Vary:'Authorization'},{Vary:'*'}]){
  const h=harness();h.headers(headers);const photo='/'+hashes[0].path;
  assert.equal((await h.request(photo)).status,200);assert.equal(h.requests[0][1].credentials,'omit');assert.equal(h.entries.size,0);
  h.offline();assert.equal((await h.request(photo)).status,503);
 }
 const h=harness();h.redirect(true);await h.request('/privacy/','navigate');assert.equal(h.entries.size,0);
});

test('initial precache also refuses responses marked private or no-store',async()=>{
 const h=harness();h.headers({'Cache-Control':'private, no-store'});await h.event('install');assert.equal(h.entries.size,0);
});
