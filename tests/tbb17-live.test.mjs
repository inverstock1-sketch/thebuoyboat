import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {transformCore,permitLiveRequest} from '../tools/tbb17-live-preview.mjs';
import {checks,disposable} from '../tools/tbb17-live-browser.mjs';
const origin='http://127.0.0.1:49152',api='http://127.0.0.1:54321';
const key='eyJhbGciOiJIUzI1NiJ9.'+Buffer.from(JSON.stringify({role:'anon'})).toString('base64url')+'.synthetic';
test('live preview only rewrites exact active candidate config and permits anonymous loopback only',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),rel=html.match(/src="(\/assets\/tbb-app\.[a-f0-9]{12}\.js)"/)[1];
 const src=await readFile(new URL('..'+rel,import.meta.url),'utf8'),config={origin:api,key};
 const b=transformCore(src,origin,config);
 assert(!b.includes('supabase.co'));assert(!b.includes('sb_publishable_'));assert(b.includes(key));assert(b.includes('location.origin!=='+JSON.stringify(origin)));
 assert.throws(()=>transformCore(src,'https://example.com',config));
 assert.throws(()=>transformCore(src,origin,{origin:'https://example.com',key}));
 assert.throws(()=>transformCore(src,origin,{origin:api,key:key.replace(key.split('.')[1],Buffer.from('{"role":"service_role"}').toString('base64url'))}));
 assert.throws(()=>transformCore(src+src,origin,config));
 assert(permitLiveRequest(api+'/rest/v1/seller_catalog',origin));
 assert(permitLiveRequest(origin+'/assets/main.js',origin));
 assert(!permitLiveRequest(api+'/admin',origin));
 assert(!permitLiveRequest('https://thebuoyboat.com/',origin));
 assert(!permitLiveRequest('https://example.supabase.co/rest/v1/sellers',origin));
 assert(!permitLiveRequest('http://127.0.0.1:49153/',origin));
});
test('actual browser runner gates all execution to exact disposable CI and names each acceptance check',()=>{
 const env={GITHUB_ACTIONS:'true',RUNNER_ENVIRONMENT:'github-hosted',GITHUB_REPOSITORY:'inverstock1-sketch/thebuoyboat',GITHUB_REF:'refs/heads/tbb/florida-development',TBB13_DISPOSABLE:'yes'};
 assert(disposable(env));for(const k of Object.keys(env))assert(!disposable({...env,[k]:'other'}));assert(!disposable({}));assert.equal(checks.length,14);assert.equal(new Set(checks).size,14);
});
