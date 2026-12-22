// Runs only with Node 24+. No network, no real database, no credentials.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const raw = readFileSync(new URL('supabase/functions/notify/index.ts', root), 'utf8');
const calls = [];
let handler, authUser = {id:'test-user'}, gate = {data:true,error:null}, subscriptions = [];
globalThis.Deno = { env:{ get:()=>undefined },serve:f=>{handler=f} };
globalThis.__tbbMockClient = () => ({
  auth:{getUser:async()=>({data:{user:authUser}})},
  rpc:async(name, args)=>{calls.push({name,args});return gate},
  from(table){calls.push({table});return {select(){return this},eq(){return Promise.resolve({data:subscriptions,error:null})}}}
});
const src = raw.replace('import { createClient } from "jsr:@supabase/supabase-js@2";','const createClient = globalThis.__tbbMockClient;');
assert.notEqual(src,raw);
const originalFetch=globalThis.fetch;
globalThis.fetch = async()=>{throw new Error('External network is prohibited in these tests')};
const {approvedPushEndpoint,readLimitedJson} = await import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(src,{mode:'strip'})).toString('base64'));
test.after(()=>{globalThis.fetch=originalFetch;delete globalThis.Deno;delete globalThis.__tbbMockClient});
const req = (body, token='mock') => new Request('https://example.invalid/notify',{method:'POST',headers:{Authorization:token?'Bearer '+token:'','Content-Type':'application/json'},body:JSON.stringify(body)});

test('approved HTTPS providers with mock endpoints',()=>{
 for(const u of ['https://fcm.googleapis.com/fcm/send/mock','https://updates.push.services.mozilla.com/wpush/v2/mock','https://web.push.apple.com/mock','https://wns2-example.notify.windows.com/mock?token=mock'])assert.equal(approvedPushEndpoint(u),true);
});
test('denies nonapproved hosts, credentials, redirects-as-URL, explicit ports and malformed URLs',()=>{
 for(const u of [null,'http://fcm.googleapis.com/mock','https://not-approved.example/mock','https://fcm.googleapis.com.example.invalid/mock','https://fcm.googleapis.com@not-approved.example/mock','https://fcm.googleapis.com:443/mock','https://web.push.apple.com/mock#fragment','https://web.push.apple.com/abc def','https://web.push.apple.com/abc\\def','https://127.0.0.1/mock','https://web.push.apple.com/'+ 'x'.repeat(1001)])assert.equal(approvedPushEndpoint(u),false,String(u).slice(0,75));
});
test('valid JSON object and malformed/oversize bodies',async()=>{
 assert.deepEqual(await readLimitedJson(req({action:'test'})),{action:'test'});
 assert.equal(await readLimitedJson(req(['test'])),null);
 assert.equal(await readLimitedJson(req({action:'test',unused:'x'.repeat(3000)})),null);
 assert.equal(await readLimitedJson(new Request('https://example.invalid',{method:'POST',body:'{broken'})),null);
});
test('auth required; no database test gate for unsigned users',async()=>{
 calls.length=0;authUser=null;const r=await handler(req({action:'test'}));assert.equal(r.status,401);assert.equal(calls.length,0);authUser={id:'test-user'};
});
test('atomic cooldown fails closed if migration is absent',async()=>{
 calls.length=0;gate={data:null,error:{message:'missing'}};
 let r=await handler(req({action:'test'}));assert.equal(r.status,503);assert.equal(calls.some(c=>c.table==='push_subscriptions'),false);
 gate={data:false,error:null};r=await handler(req({action:'test'}));assert.equal(r.status,429);assert.equal(calls.some(c=>c.table==='push_subscriptions'),false);
});
test('authorized test uses only the current user and skips unsupported destination before sending',async()=>{
 calls.length=0;gate={data:true,error:null};subscriptions=[{endpoint:'https://not-approved.example/mock',p256dh:'fake',auth:'fake',lang:'en'}];
 const r=await handler(req({action:'test'}));assert.equal(r.status,200);assert.deepEqual(await r.json(),{sent:0});assert.deepEqual(calls[0],{name:'claim_notify_test',args:{p_user:'test-user'}});
});
test('message IDs must be numeric positive safe integers',async()=>{
 calls.length=0;
 for(const id of ['1',0,-1,1.1,null]){const r=await handler(req({action:'message',id}));assert.equal(r.status,400)}
 assert.equal(calls.length,0);
});

const html = readFileSync(new URL('index.html',root),'utf8');
const corePath=html.match(/data-tbb-bundle="core" src="\/([^"]+)"/)[1];
const core=readFileSync(new URL(corePath,root),'utf8');
const start=core.indexOf('async function loadSellers(){');
const end=core.indexOf('function openAuth(start)',start);
assert(start>0&&end>start);
const loadFn=core.slice(start,end);
function catalogHarness(uid,publicRows,ownRow,{catalogError=null,ownError=null}={}){
 const paths=[];
 const LIVE={uid,status:'loading',raw:{},me:null};
 LIVE.sb={from(table){const state={table};paths.push(state);return {
   select(fields){state.fields=fields;return this},
   limit(n){state.limit=n;return Promise.resolve({data:publicRows,error:catalogError})},
   eq(key,value){state.key=key;state.value=value;return this},
   maybeSingle(){return Promise.resolve({data:ownRow,error:ownError})}
 }}};
 const context=vm.createContext({LIVE,S:{},loadPriv:async()=>{},render:()=>{},renderLive:()=>{},sstr:(v,n)=>typeof v==='string'?v.slice(0,n):'',snum:v=>Number(v)||0,byNew:()=>0,cleanBoat:x=>x,cleanProd:x=>x,cleanAd:x=>x,cleanRent:x=>x,cleanBiz:x=>x});
 vm.runInContext(loadFn,context);
 return {LIVE,paths,run:()=>vm.runInContext('loadSellers()',context)};
}
test('anonymous catalog never requests the private sellers table',async()=>{
 const {LIVE,paths,run}=catalogHarness(null,[{id:'seller-a',data:{name:'Public',products:[{id:'p'}]}}],null);
 await run();assert.equal(paths.length,1);assert.equal(paths[0].table,'seller_catalog');assert.equal(LIVE.me,null);assert.equal(LIVE.prods.length,1);
});
test('signed-in user retrieves only their own private row and renders public projection',async()=>{
 const {LIVE,paths,run}=catalogHarness('a',[{id:'a',data:{name:'A',products:[{id:'p',title:'Public'}]}},{id:'b',data:{name:'B',products:[]}}],{id:'a',data:{name:'A',phone:'private-phone',plan:{id:'free'},products:[{id:'p',internal:'private'}]}});
 await run();assert.equal(paths[0].table,'seller_catalog');assert.deepEqual(paths[1],{table:'sellers',fields:'id,data',key:'id',value:'a'});assert.equal(LIVE.me.phone,'private-phone');assert.equal(LIVE.prods[0].internal,undefined);assert.equal(LIVE.raw.a.phone,undefined);
});
test('missing catalog never falls back to broad access to raw seller documents',async()=>{
 const {LIVE,paths,run}=catalogHarness(null,[],null,{catalogError:{message:'missing'}});
 await run();assert.equal(LIVE.status,'error');assert.equal(paths.length,1);assert.equal(paths[0].table,'seller_catalog');
});
test('account switch during a load cannot restore previous private row',async()=>{
 const {LIVE,run}=catalogHarness('a',[],{id:'a',data:{phone:'private-old'}});
 const pending=run();LIVE.uid='b';await pending;assert.equal(LIVE.me,null);
});
