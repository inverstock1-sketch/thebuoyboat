import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {localPublicConfig,localRoute,isDeniedOrEmpty,CHECKS} from '../tools/tbb13-supabase.mjs';
const jwt=role=>'eyJhbGciOiJIUzI1NiJ9.'+Buffer.from(JSON.stringify({role})).toString('base64url')+'.synthetic';
test('local status only accepts exact loopback URL and anon role',()=>{
 const status=(url,role)=>'API_URL="'+url+'"\nANON_KEY="'+jwt(role)+'"\n';
 assert.equal(localPublicConfig(status('http://127.0.0.1:54321','anon')).origin,'http://127.0.0.1:54321');
 for(const url of ['https://thebuoyboat.com','http://localhost:54321','http://127.0.0.1:54322'])assert.throws(()=>localPublicConfig(status(url,'anon')));
 assert.throws(()=>localPublicConfig(status('http://127.0.0.1:54321','service_role')));
});
test('only local service paths are accepted; external and path traversal rejected',()=>{
 assert.equal(localRoute('/rest/v1/sellers?select=*').origin,'http://127.0.0.1:54321');
 for(const route of ['https://example.com','//example.com/a','/rest/v1/../../private','/rest/v1/\\evil','/secret'])assert.throws(()=>localRoute(route));
});
test('denial cannot be faked by server error or nonempty successful payload',()=>{
 assert(isDeniedOrEmpty({status:403,ok:false}));assert(isDeniedOrEmpty({status:200,ok:true,data:[]}));
 assert(!isDeniedOrEmpty({status:500,ok:false}));assert(!isDeniedOrEmpty({status:200,ok:true,data:[{}]}));
});
test('local stack is pinned, branch guarded, test-only, and cleanup required',()=>{
 const s=readFileSync(new URL('../tools/tbb13-local-stack.sh',import.meta.url),'utf8');
 assert.match(s,/RUNNER_ENVIRONMENT:-.*github-hosted/);assert.match(s,/sha256sum --check/);assert.match(s,/unset SUPABASE_ACCESS_TOKEN/);assert.match(s,/stop --no-backup/);
 assert.doesNotMatch(s,/supabase link|db push|functions deploy/);assert.equal(CHECKS.length,21);
});

test('photo deletion fix is limited to the own photos metadata and preserves bucket isolation',()=>{
 const s=readFileSync(new URL('../supabase/staged/tbb13_photo_owner.sql',import.meta.url),'utf8');
 assert.match(s,/for select to authenticated/);assert.match(s,/bucket_id = 'photos' and owner_id = \(select auth.uid\(\)\)::text/);
 assert.doesNotMatch(s,/for select to anon|using \(true\)/i);
});
