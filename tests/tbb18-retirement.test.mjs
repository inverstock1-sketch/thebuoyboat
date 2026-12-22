import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {retirementChecks} from '../tools/tbb18-supabase.mjs';
const root=new URL('../',import.meta.url);
const core=readFileSync(new URL('tools/tbb18-retirement-client.js',root),'utf8');
const helper=core.slice(core.indexOf('async function flushRetiredPhotos('),core.indexOf('function retryRetiredPhotos('));
const key='a'.repeat(32)+'.jpg';
function harness({first=[key],last=[],gate=null}={}){
 const calls=[],LIVE={uid:'A',epoch:1};let n=0;
 LIVE.sb={rpc:async(name)=>{calls.push(name);if(!n++&&gate)await gate;return {data:n===1?first:last,error:null}},storage:{from(bucket){calls.push(bucket);return {remove:async keys=>{calls.push([...keys]);return {error:null}}}}}};
 const ctx=vm.createContext({LIVE,sessionSnapshot:()=>({uid:LIVE.uid,epoch:LIVE.epoch,sb:LIVE.sb}),sessionCurrent:s=>s.uid===LIVE.uid&&s.epoch===LIVE.epoch&&s.sb===LIVE.sb,toast:()=>{},t:k=>k});
 vm.runInContext(helper,ctx);
 return {LIVE,calls,run:()=>vm.runInContext('flushRetiredPhotos()',ctx)}
}
test('retirement drains only exact keys returned by owner RPC and verifies pending list',async()=>{
 const h=harness({first:[key,key]});assert.equal(await h.run(),true);assert.deepEqual(h.calls.slice(0,2),['tbb_pending_photo_retirements','photos']);assert.equal(h.calls[2].length,1);assert.equal(h.calls[2][0],key);assert.equal(h.calls[3],'tbb_pending_photo_retirements');
 const f=harness({last:[key]});assert.equal(await f.run(),false);
});
test('retirement rejects invalid RPC paths and old session before any Storage request',async()=>{
 const bad=harness({first:[key,'../private.jpg']});assert.equal(await bad.run(),false);assert.equal(bad.calls.length,1);
 let release;const gate=new Promise(r=>release=r),h=harness({gate});const work=h.run();h.LIVE.uid='B';h.LIVE.epoch++;release();assert.equal(await work,false);assert.deepEqual(h.calls,['tbb_pending_photo_retirements']);
});
test('retirement migration does not directly delete Storage metadata or expose ledger',()=>{
 const s=readFileSync(new URL('supabase/staged/tbb18_photo_retirement.sql',root),'utf8');
 assert.doesNotMatch(s,/delete\s+from\s+storage\.objects/i);assert.match(s,/pg_advisory_xact_lock/);assert.match(s,/as restrictive for delete/);assert.match(s,/revoke all on table tbb_private.retired_photos/);
 assert.match(s,/retirement_requires_read_committed/);assert.match(s,/photo_not_owned/);assert.match(s,/photo_retired/);
});
test('native retirement is rollback-only and actual Storage suite has ten distinct checks',()=>{
 const sql=readFileSync(new URL('tests/tbb18-retirement.test.sql',root),'utf8');assert.match(sql,/TBB18_DISPOSABLE_CLUSTER_REQUIRED/);assert.match(sql,/rollback;\s*$/);
 assert.equal([...sql.matchAll(/(?:select|perform) tbb18_assert\.ok\(/g)].length,15);
 assert.equal(retirementChecks.length,10);assert.equal(new Set(retirementChecks).size,10);
 const runner=readFileSync(new URL('tools/tbb13-local-stack.sh',root),'utf8');assert(runner.indexOf('tools/tbb13-supabase.mjs')<runner.indexOf('migration up --local'));assert(runner.indexOf('tools/tbb18-supabase.mjs')<runner.indexOf('tools/tbb17-live-browser.mjs'));assert(runner.indexOf('migration up --local')<runner.indexOf('tools/tbb18-supabase.mjs'));
});

test('active fingerprinted extension is identical to reviewed source and wraps authenticated UI writes',async()=>{
 const html=readFileSync(new URL('index.html',root),'utf8');
 const src=html.match(/data-tbb-bundle="retirement" src="\/(assets\/tbb-retirement\.[a-f0-9]{12}\.js)"/)?.[1];
 assert(src);assert.equal(readFileSync(new URL(src,root),'utf8'),core);
 const calls=[],warnings=[],LIVE={uid:'A',sessionEpoch:1,status:'ok',me:{products:[{id:'p1',photos:[{a:'a'.repeat(32)}]}]}},S={edit:{gone:[{a:'a'.repeat(32)}]}};
 let queue=[],deleteSucceeds=true,editSucceeds=true;
 LIVE.sb={rpc:async name=>{calls.push(name);return {data:[...queue],error:null}},storage:{from(bucket){assert.equal(bucket,'photos');return {remove:async keys=>{calls.push('remove');queue=queue.filter(k=>!keys.includes(k));return {error:null}}}}}};
 const ctx=vm.createContext({LIVE,S,T:{en:{},es:{}},sessionSnapshot:()=>({uid:LIVE.uid,epoch:LIVE.sessionEpoch,sb:LIVE.sb}),sessionCurrent:s=>s.uid===LIVE.uid&&s.epoch===LIVE.sessionEpoch&&s.sb===LIVE.sb,toast:x=>warnings.push(x),t:k=>k,sid:String,photosOf:x=>x.photos||[],
  delItem:async()=>{if(deleteSucceeds){LIVE.me.products=[];queue=[key]}},
  saveEdit:async()=>{if(editSucceeds){queue=[key];S.edit=null}return editSucceeds},
  loadSellers:async()=>{}});
 const tick=()=>new Promise(resolve=>setImmediate(resolve));
 vm.runInContext(core,ctx);await tick();assert.equal(calls.length,1);
 calls.length=0;deleteSucceeds=false;await vm.runInContext("delItem('p1','products','A')",ctx);await tick();assert.deepEqual(calls,[]);
 deleteSucceeds=true;await vm.runInContext("delItem('p1','products','A')",ctx);await tick();assert.deepEqual(calls,['tbb_pending_photo_retirements','remove','tbb_pending_photo_retirements']);assert.deepEqual(queue,[]);
 calls.length=0;editSucceeds=false;await vm.runInContext('saveEdit()',ctx);await tick();assert.deepEqual(calls,[]);
 editSucceeds=true;await vm.runInContext('saveEdit()',ctx);await tick();assert.deepEqual(calls,['tbb_pending_photo_retirements','remove','tbb_pending_photo_retirements']);
 calls.length=0;queue=[key];await vm.runInContext('loadSellers()',ctx);await tick();assert.deepEqual(calls,[]);
 LIVE.sessionEpoch++;await vm.runInContext('loadSellers()',ctx);await tick();assert.deepEqual(calls,['tbb_pending_photo_retirements','remove','tbb_pending_photo_retirements']);assert.deepEqual(queue,[]);assert.deepEqual(warnings,[]);
});

test('deferred extension preserves an in-flight core catalog load sequence',async()=>{
 const LIVE={uid:null,sessionEpoch:0,status:'loading',sb:{}};
 let release;
 const gate=new Promise(resolve=>release=resolve);
 const ctx=vm.createContext({LIVE,gate,S:{},T:{en:{},es:{}},sessionSnapshot:()=>({uid:LIVE.uid,epoch:LIVE.sessionEpoch,sb:LIVE.sb}),sessionCurrent:()=>true,delItem:async()=>{},saveEdit:async()=>{},toast:()=>{},t:k=>k});
 vm.runInContext('async function loadSellers(){const seq=(loadSellers.seq||0)+1;loadSellers.seq=seq;await gate;if(loadSellers.seq!==seq)return;LIVE.status="ok"}',ctx);
 const started=vm.runInContext('loadSellers()',ctx);
 assert.equal(vm.runInContext('loadSellers.seq',ctx),1);assert.equal(LIVE.status,'loading');
 vm.runInContext(core,ctx);
 assert.equal(vm.runInContext('loadSellers.seq',ctx),1);
 release();await started;assert.equal(LIVE.status,'ok');
 await vm.runInContext('loadSellers()',ctx);assert.equal(vm.runInContext('loadSellers.seq',ctx),2);
});
