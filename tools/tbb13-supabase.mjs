// Real local Supabase API acceptance. Synthetic users only. No service-role key.
import assert from 'node:assert/strict';
import {randomUUID,randomBytes} from 'node:crypto';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {createManifest,verifyBackup,imageDigest} from './tbb16-storage-recovery.mjs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
export const syntheticJpeg=()=>Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAQABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDmqKKK+sPhT//Z','base64');
export const ORIGIN='http://127.0.0.1:54321';
export const CHECKS=[
 'Auth signup, password login and verified identity',
 'Owner private profile and product publication',
 'Anonymous catalog projection excludes private data',
 'Anonymous raw seller and profile access denied',
 'Other account cannot read or overwrite private rows',
 'Storage requires authentication and accepts JPEG',
 'Public photo bytes match original; outsider cannot delete',
 'Owner deletes own photo',
 'Buyer creates participant conversation and message',
 'Seller reads conversation; outsider cannot read or write',
 'Client cannot forge message sender or timestamp',
 'Realtime sends private new message only to participant',
 'Notification function rejects anonymous and invalid input',
 'Notification public key and zero-recipient rate gate',
 'Authenticated owner edits and deletes catalog listing',
 'Sign-out revokes refresh token',
 'Storage backup exports original bytes and catalog reference',
 'Manifest rejects tampered backup and mismatched key',
 'Synthetic image lost but listing reference remains recoverable',
 'Restored original image key and bytes match checksum',
 'Recovered image ownership protects it from outsider, then cleanup'
];
export function localPublicConfig(env){
 const entries=new Map();
 for(const line of env.split(/\r?\n/)){const m=line.match(/^([A-Z_]+)="([^"]*)"$/);if(m)entries.set(m[1],m[2]);}
 const origin=entries.get('API_URL'),key=entries.get('ANON_KEY');
 if(origin!==ORIGIN||!key||!/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(key))throw Error('Expected local status and legacy anonymous JWT');
 let claims;try{claims=JSON.parse(Buffer.from(key.split('.')[1],'base64url'))}catch{throw Error('Invalid local anonymous JWT')}
 if(claims.role!=='anon')throw Error('Only anonymous JWT allowed');
 return {origin,key};
}
export function localRoute(route){
 if(typeof route!=='string'||!/^\/(auth|rest|storage|functions)\/v1\//.test(route)||route.includes('\\'))throw Error('Not a permitted local API path');
 const url=new URL(route,ORIGIN);if(url.origin!==ORIGIN||!/^\/(auth|rest|storage|functions)\/v1\//.test(url.pathname))throw Error('Invalid local endpoint');return url;
}
export function isDeniedOrEmpty(r){return (r.status===401||r.status===403||r.status===404)||(r.ok&&Array.isArray(r.data)&&r.data.length===0)}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function must(r,label){assert(r.ok,label+' HTTP '+r.status);return r.data}
function first(r,label){const rows=must(r,label);assert(Array.isArray(rows)&&rows.length===1,label+' expected one row');return rows[0]}
function denied(r,label){assert(isDeniedOrEmpty(r),label+' unexpectedly allowed (HTTP '+r.status+')')}
function wsChannel(key,session,cid){
 const uri=new URL(ORIGIN.replace('http:','ws:')+'/realtime/v1/websocket');uri.searchParams.set('apikey',key);uri.searchParams.set('vsn','1.0.0');
 const ws=new WebSocket(uri),events=[],topic='realtime:tbb13-'+randomUUID();let ready=false,closed=false;
 const joined=new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('Realtime join timed out')),15000);
  ws.addEventListener('open',()=>ws.send(JSON.stringify({topic,event:'phx_join',ref:'1',payload:{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[{event:'INSERT',schema:'public',table:'messages',filter:'conversation_id=eq.'+cid}]},access_token:session.access_token}})));
  ws.addEventListener('message',msg=>{try{const d=JSON.parse(msg.data);if(d.topic!==topic)return;
   if(d.event==='phx_reply'&&d.ref==='1'&&d.payload.status!=='ok'){clearTimeout(timer);reject(Error('Realtime join refused'))}
   if(d.event==='system'&&d.payload?.extension==='postgres_changes'&&d.payload.status==='ok'){ready=true;clearTimeout(timer);resolve()}
   if(d.event==='postgres_changes')events.push(d.payload?.data?.record||d.payload?.record);
  }catch{/* malformed events are not counted */}});
  ws.addEventListener('error',()=>{clearTimeout(timer);reject(Error('Realtime socket error'))});
  ws.addEventListener('close',()=>{closed=true;clearTimeout(timer);if(!ready)reject(Error('Realtime closed before subscription'))});
 });
 return {joined,events,closed:()=>closed,close:()=>ws.close()};
}
export async function execute({statusFile,evidenceFile}){
 // Runner-owned, ephemeral CI workspace only. No accidental use on a real local stack.
 if(process.env.GITHUB_ACTIONS!=='true'||process.env.GITHUB_REPOSITORY!=='inverstock1-sketch/thebuoyboat'||process.env.GITHUB_REF!=='refs/heads/tbb/florida-development'||process.env.RUNNER_ENVIRONMENT!=='github-hosted'||process.env.TBB13_DISPOSABLE!=='yes')throw Error('Disposable hosted CI required');
 const {origin,key}=localPublicConfig(await readFile(statusFile,'utf8'));
 const report={stage:'TBB-13',commit:process.env.GITHUB_SHA,scope:'Actual local Supabase services; synthetic users; no real accounts, no external notifications',status:'FAIL',checks:[],count:CHECKS.length};
 const save=()=>writeFile(evidenceFile,JSON.stringify(report,null,2)+'\n');
 const http=async(route,{method='GET',token=key,json,body,headers={}}={})=>{
  const h={apikey:key,Authorization:'Bearer '+token,...headers};
  if(json!==undefined){h['Content-Type']='application/json';body=JSON.stringify(json)}
  const res=await fetch(localRoute(route),{method,headers:h,body,redirect:'error',signal:AbortSignal.timeout(15000)});
  const bytes=Buffer.from(await res.arrayBuffer());let data;try{data=JSON.parse(bytes.toString('utf8'))}catch{data=null}
  return {status:res.status,ok:res.ok,data,bytes};
 };
 const rest=(table,session,opt={})=>http('/rest/v1/'+table,{token:session?.access_token,...opt});
 const rpc=(name,session,json)=>rest('rpc/'+name,session,{method:'POST',json});
 const insert=(table,session,json)=>rest(table,session,{method:'POST',json,headers:{Prefer:'return=representation'}});
 const patch=(table,session,json)=>rest(table,session,{method:'PATCH',json,headers:{Prefer:'return=representation'}});
 const storage=(route,session,opt={})=>http('/storage/v1/'+route,{token:session?.access_token,...opt});
 const notify=(session,json)=>http('/functions/v1/notify',{method:'POST',token:session?.access_token,json});
 const id=()=>randomUUID();
 const runid=randomBytes(8).toString('hex');
 const creds=['seller','buyer','outsider'].map(role=>({email:'tbb13-'+role+'-'+runid+'@example.com',password:'Qa!'+randomBytes(18).toString('hex')}));
 let seller,buyer,outsider,conv,msg,login,channels=[],backupDir,manifest;
 const recoveryKey=randomBytes(16).toString('hex')+'.jpg';
 const photo=randomBytes(16).toString('hex')+'.jpg';
 const jpeg=syntheticJpeg();
 const checkpoint=async(i,fn)=>{
  try{await fn();report.checks.push({name:CHECKS[i],status:'PASS'});console.log('PASS '+CHECKS[i]);await save()}
  catch(e){report.checks.push({name:CHECKS[i],status:'FAIL',reason:String(e.message).slice(0,300)});await save();if(i===0)throw e;}
 };
 try{
  await checkpoint(0,async()=>{
   const users=[];
   for(const c of creds){const x=must(await http('/auth/v1/signup',{method:'POST',json:c}),'Signup');assert(x.access_token&&x.user?.id,'Signup missing authenticated session');users.push(x)}
   [seller,buyer,outsider]=users;assert.equal(new Set(users.map(x=>x.user.id)).size,3);
   login=must(await http('/auth/v1/token?grant_type=password',{method:'POST',json:creds[1]}),'Password login');assert.equal(login.user.id,buyer.user.id);
   assert.equal(must(await http('/auth/v1/user',{token:login.access_token}),'Authenticated identity').id,buyer.user.id);
  });
  await checkpoint(1,async()=>{
   first(await insert('profiles_private',seller,{id:seller.user.id,full_name:'Synthetic Seller',phone:'5550010010'}),'Private profile insert');
   first(await insert('sellers',seller,{id:seller.user.id,data:{name:'Synthetic Marine',phone:'TBB13_PRIVATE',products:[{id:'synthetic-part',title:'Synthetic bilge pump',price:20,brand:'QA',phone:'TBB13_PRIVATE',ph:0}]}}),'Seller insert');
   assert.equal(first(await rest('profiles_private?select=*',seller),'Owner profile').full_name,'Synthetic Seller');
  });
  await checkpoint(2,async()=>{
   const row=first(await rest('seller_catalog?select=*'),'Public catalog');assert.equal(row.data.products[0].title,'Synthetic bilge pump');assert(!JSON.stringify(row).includes('TBB13_PRIVATE'),'Private field was projected');
  });
  await checkpoint(3,async()=>{denied(await rest('sellers?select=*'),'Anonymous sellers');denied(await rest('profiles_private?select=*'),'Anonymous profiles')});
  await checkpoint(4,async()=>{
   denied(await rest('profiles_private?select=*',outsider),'Outsider profiles');
   denied(await rest('sellers?select=*',outsider),'Outsider raw seller');
   denied(await patch('sellers?id=eq.'+seller.user.id,outsider,{data:{name:'Not allowed'}}),'Outsider overwrite');
   assert.equal(first(await rest('seller_catalog?select=*'),'Unchanged catalog').data.name,'Synthetic Marine');
  });
  await checkpoint(5,async()=>{
   const opt={method:'POST',body:jpeg,headers:{'Content-Type':'image/jpeg','x-upsert':'false'}};
   const anon=await storage('object/photos/'+photo,null,opt);assert(!anon.ok,'Anonymous upload allowed');
   must(await storage('object/photos/'+photo,seller,opt),'Owner upload');
  });
  await checkpoint(6,async()=>{
   const got=await storage('object/public/photos/'+photo);assert(got.ok&&got.bytes.equals(jpeg),'Public JPEG bytes differ');
   const listOpt={method:'POST',json:{prefix:'',limit:100,offset:0}};
   const own=must(await storage('object/list/photos',seller,listOpt),'Owner photo listing');assert(own.some(x=>x.name===photo),'Owner cannot see own photo metadata');
   const other=must(await storage('object/list/photos',outsider,listOpt),'Outsider photo listing');assert(!other.some(x=>x.name===photo),'Outsider sees owner metadata');
   await storage('object/photos',outsider,{method:'DELETE',json:{prefixes:[photo]}});
   assert((await storage('object/public/photos/'+photo)).bytes.equals(jpeg),'Outsider removed photo');
  });
  await checkpoint(7,async()=>{
   const removed=must(await storage('object/photos',seller,{method:'DELETE',json:{prefixes:[photo]}}),'Owner photo delete');assert(Array.isArray(removed)&&removed.some(x=>x.name===photo),'Storage returned no deleted object');
   assert(!(await storage('object/public/photos/'+photo)).ok,'Deleted photo still retrievable');
  });
  await checkpoint(8,async()=>{
   conv=first(await insert('conversations',buyer,{item_key:'synthetic-part',item_title:'Synthetic bilge pump',buyer_id:buyer.user.id,seller_id:seller.user.id,buyer_name:'Buyer QA',seller_name:'Seller QA'}),'Create conversation');
   msg=first(await insert('messages',buyer,{conversation_id:conv.id,sender_id:buyer.user.id,kind:'text',body:'Synthetic inquiry'}),'Send message');
   assert.equal(first(await rest('conversations?id=eq.'+conv.id,seller),'Seller inbox').last_body,'Synthetic inquiry');
  });
  await checkpoint(9,async()=>{
   assert.equal(first(await rest('messages?conversation_id=eq.'+conv.id,seller),'Seller message').id,msg.id);
   denied(await rest('conversations?id=eq.'+conv.id,outsider),'Outsider thread');denied(await rest('messages?conversation_id=eq.'+conv.id,outsider),'Outsider messages');
   const r=await insert('messages',outsider,{conversation_id:conv.id,sender_id:outsider.user.id,kind:'text',body:'not allowed'});assert(!r.ok,'Outsider sent message');
  });
  await checkpoint(10,async()=>{
   const forged=await insert('messages',buyer,{conversation_id:conv.id,sender_id:seller.user.id,kind:'text',body:'not allowed'});assert(!forged.ok,'Forged sender allowed');
   const time=await insert('messages',buyer,{conversation_id:conv.id,sender_id:buyer.user.id,kind:'text',body:'not allowed',created_at:'2020-01-01'});assert(!time.ok,'Forged timestamp allowed');
  });
  await checkpoint(11,async()=>{
   const authorized=wsChannel(key,seller,conv.id),unauthorized=wsChannel(key,outsider,conv.id);channels=[authorized,unauthorized];
   await Promise.all(channels.map(c=>c.joined));
   const fresh=first(await insert('messages',buyer,{conversation_id:conv.id,sender_id:buyer.user.id,kind:'text',body:'Synthetic realtime probe'}),'Realtime trigger');
   for(let i=0;i<100&&!authorized.events.some(x=>String(x?.id)===String(fresh.id));i++)await pause(100);
   assert(authorized.events.some(x=>String(x?.id)===String(fresh.id)),'Participant received no realtime message');
   await pause(2000);assert(!unauthorized.closed()&&!unauthorized.events.some(x=>String(x?.id)===String(fresh.id)),'Outsider received message or lost subscription before proof');
   for(const c of channels)c.close();channels=[];
  });
  await checkpoint(12,async()=>{
   const una=await notify(null,{action:'key'});assert.equal(una.status,401,'Anonymous function denial');
   const wrong=await notify(buyer,{action:'not-a-real-action'});assert.equal(wrong.status,400,'Invalid function action denial');
  });
  await checkpoint(13,async()=>{
   const publicKey=must(await notify(buyer,{action:'key'}),'Get local VAPID public key');assert.equal(typeof publicKey.key,'string');
   const subs=must(await rest('push_subscriptions?select=endpoint',buyer),'No recipients');assert.equal(subs.length,0);
   const zero=must(await notify(buyer,{action:'test'}),'Zero-recipient notification test');assert.equal(zero.sent,0);
   assert.equal((await notify(buyer,{action:'test'})).status,429,'Repeat notification rate gate');
  });
  await checkpoint(14,async()=>{
   first(await patch('sellers?id=eq.'+seller.user.id,seller,{data:{name:'Synthetic Marine',products:[{id:'synthetic-part',title:'Updated pump',price:21}]}}),'Owner edit');
   assert.equal(first(await rest('seller_catalog?select=*'),'Updated catalog').data.products[0].title,'Updated pump');
   must(await rest('sellers?id=eq.'+seller.user.id,seller,{method:'DELETE'}),'Owner delete');
   assert.equal(must(await rest('seller_catalog?select=*'),'Empty catalog').length,0);
  });
  await checkpoint(15,async()=>{
   must(await http('/auth/v1/logout?scope=local',{method:'POST',token:login.access_token}),'Local signout');
   const refreshed=await http('/auth/v1/token?grant_type=refresh_token',{method:'POST',json:{refresh_token:login.refresh_token}});assert(!refreshed.ok,'Revoked refresh token accepted');
  });
  await checkpoint(16,async()=>{
   backupDir=await mkdtemp(path.join(path.dirname(evidenceFile),'tbb16-jpeg-'));
   const opt={method:'POST',body:jpeg,headers:{'Content-Type':'image/jpeg','x-upsert':'false'}};
   must(await storage('object/photos/'+recoveryKey,seller,opt),'Synthetic source photo');
   first(await insert('sellers',seller,{id:seller.user.id,data:{name:'Synthetic Recovery',products:[{id:'recovery-part',title:'Synthetic recovery part',price:20,photo:recoveryKey.slice(0,-4)}]}}),'Recovery listing');
   const row=first(await rest('seller_catalog?select=*'),'Recovery catalog projection');assert.equal(row.data.products[0].photo,recoveryKey.slice(0,-4));
   const original=await storage('object/public/photos/'+recoveryKey);assert(original.ok&&original.bytes.equals(jpeg));
   manifest=createManifest(recoveryKey,original.bytes);
   await writeFile(path.join(backupDir,'photo.jpg'),original.bytes,{flag:'wx',mode:0o600});
   await writeFile(path.join(backupDir,'manifest.json'),JSON.stringify(manifest),{flag:'wx',mode:0o600});
   report.storageRecovery={sourceSha256:manifest.sha256,bytes:manifest.bytes};
  });
  await checkpoint(17,async()=>{
   const stored=JSON.parse(await readFile(path.join(backupDir,'manifest.json'),'utf8')),bytes=await readFile(path.join(backupDir,'photo.jpg'));
   verifyBackup(stored,bytes,recoveryKey);
   const tampered=Buffer.from(bytes);tampered[10]^=1;
   assert.throws(()=>verifyBackup(stored,tampered,recoveryKey));
   assert.throws(()=>verifyBackup(stored,bytes,'0'.repeat(32)+'.jpg'));
  });
  await checkpoint(18,async()=>{
   // Only this randomly generated synthetic object; keep the listing to test its existing reference.
   verifyBackup(JSON.parse(await readFile(path.join(backupDir,'manifest.json'),'utf8')),await readFile(path.join(backupDir,'photo.jpg')),recoveryKey);
   const removed=must(await storage('object/photos',seller,{method:'DELETE',json:{prefixes:[recoveryKey]}}),'Synthetic source loss');
   assert(removed.some(x=>x.name===recoveryKey));assert(!(await storage('object/public/photos/'+recoveryKey)).ok);
   assert.equal(first(await rest('seller_catalog?select=*'),'Surviving listing').data.products[0].photo,recoveryKey.slice(0,-4));
  });
  await checkpoint(19,async()=>{
   const stored=JSON.parse(await readFile(path.join(backupDir,'manifest.json'),'utf8')),bytes=await readFile(path.join(backupDir,'photo.jpg'));
   verifyBackup(stored,bytes,recoveryKey);
   must(await storage('object/photos/'+recoveryKey,seller,{method:'POST',body:bytes,headers:{'Content-Type':'image/jpeg','x-upsert':'false'}}),'Restore synthetic photo as owner');
   const restored=await storage('object/public/photos/'+recoveryKey);assert(restored.ok&&restored.bytes.equals(bytes));
   assert.equal(imageDigest(restored.bytes),stored.sha256);report.storageRecovery.restoredSha256=imageDigest(restored.bytes);
   assert.equal(first(await rest('seller_catalog?select=*'),'Restored listing').data.products[0].photo,recoveryKey.slice(0,-4));
  });
  await checkpoint(20,async()=>{
   const listOpt={method:'POST',json:{prefix:'',limit:100,offset:0}};
   assert(must(await storage('object/list/photos',seller,listOpt),'Restored owner listing').some(x=>x.name===recoveryKey));
   assert(!must(await storage('object/list/photos',outsider,listOpt),'Outsider listing').some(x=>x.name===recoveryKey));
   await storage('object/photos',outsider,{method:'DELETE',json:{prefixes:[recoveryKey]}});
   assert.equal(imageDigest((await storage('object/public/photos/'+recoveryKey)).bytes),manifest.sha256);
   const removed=must(await storage('object/photos',seller,{method:'DELETE',json:{prefixes:[recoveryKey]}}),'Cleanup recovery object');assert(removed.some(x=>x.name===recoveryKey));
   assert(!(await storage('object/public/photos/'+recoveryKey)).ok);
   must(await rest('sellers?id=eq.'+seller.user.id,seller,{method:'DELETE'}),'Cleanup recovery listing');
   assert.equal(must(await rest('seller_catalog?select=*'),'Empty recovery catalog').length,0);
   await rm(backupDir,{recursive:true,force:true});backupDir=null;report.storageRecovery.backupCleanup='PASS';
  });
  report.status=report.checks.length===CHECKS.length&&report.checks.every(c=>c.status==='PASS')?'PASS':'FAIL';
 }catch(e){report.reason=String(e.message).slice(0,300)}
 finally{for(const c of channels)try{c.close()}catch{};if(backupDir)try{await rm(backupDir,{recursive:true,force:true})}catch{report.status='FAIL';report.reason='Synthetic backup cleanup failed'};report.passed=report.checks.filter(c=>c.status==='PASS').length;await save()}
 return report;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 try{const [statusFile,evidenceFile]=process.argv.slice(2);if(!statusFile||!evidenceFile)throw Error('Need disposable status file and evidence path');const r=await execute({statusFile,evidenceFile});console.log(JSON.stringify(r,null,2));process.exitCode=r.status==='PASS'?0:1}
 catch(e){console.error('BLOCKED: '+String(e.message).slice(0,300));process.exitCode=2}
}
