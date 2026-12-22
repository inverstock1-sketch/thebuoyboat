import {test} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {startPreview} from '../tools/tbb05-preview.mjs';
test('local lab binds loopback only, disables external network, strips live scripts, and exposes only public resources',async()=>{
 const p=await startPreview();
 try{
  assert.equal(p.server.address().address,'127.0.0.1');
  const home=await fetch(p.origin);assert.equal(home.status,200);const h=await home.text();
  assert.match(h,/LAB ONLY \/ SOLO LABORATORIO/);
  assert.match(home.headers.get('content-security-policy'),/connect-src 'none'/);
  assert.match(home.headers.get('content-security-policy'),/worker-src 'none'/);
  assert.match(home.headers.get('content-security-policy'),/form-action 'self'/);
  assert.equal(home.headers.get('cache-control'),'no-store');
  assert(!h.includes('gc.zgo.at/count.js'));assert(!h.includes('cdn.jsdelivr.net/npm/@supabase'));assert(!h.includes('fonts.googleapis.com'));
  const app=h.match(/data-tbb-bundle="core" src="([^"]+)"/)[1];assert.equal((await fetch(p.origin+app)).status,200);
  const contact=await fetch(p.origin+'/contact/');assert.equal(contact.status,200);assert(!(await contact.text()).includes('gc.zgo.at/count.js'));
  for(const path of ['/sw.js','/supabase/setup.sql','/tests/tbb05-session.test.mjs','/tools/tbb05-preview.mjs','/../README.md'])assert.equal((await fetch(p.origin+path)).status,404);
  assert.equal((await fetch(p.origin+'/',{method:'POST'})).status,405);
  const wrong=await new Promise((resolve,reject)=>{const req=http.get(p.origin,{headers:{Host:'example.invalid'}},r=>{r.resume();resolve(r.statusCode)});req.on('error',reject)});assert.equal(wrong,403);
 }finally{await p.close()}
});
