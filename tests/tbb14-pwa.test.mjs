import {test} from 'node:test';
import assert from 'node:assert/strict';
import {startPwaPreview} from '../tools/tbb14-pwa-preview.mjs';
test('dedicated local PWA preview serves exact public workers with private paths uncached',async()=>{
 const p=await startPwaPreview();try{
  const root=await fetch(p.origin+'/');assert.equal(root.status,200);assert.match(root.headers.get('cache-control'),/^public/);assert.match(root.headers.get('content-security-policy'),/worker-src 'self'/);const body=await root.text();assert.match(body,/LAB ONLY/);assert(!/<script[^>]+src=["']https?:/i.test(body));
  const sw=await fetch(p.origin+'/sw.js');assert.equal(sw.status,200);assert.match(await sw.text(),/publicResponse/);
  assert.equal(p.active.length,3);
  for(const asset of p.active)assert.equal((await fetch(p.origin+asset)).status,200);
  for(const [url,init] of [['/api/synthetic-private',{}],['/?chat=synthetic',{}],['/',{headers:{Authorization:'Bearer synthetic-only'}}]]){
   const r=await fetch(p.origin+url,init);assert.equal(r.headers.get('cache-control'),'no-store');assert.match(await r.text(),/^synthetic-/);
  }
  assert.equal((await fetch(p.origin+'/supabase/setup.sql')).status,404);
  assert.equal((await fetch(p.origin+'/',{method:'POST'})).status,405);
 }finally{await p.close()}
});
