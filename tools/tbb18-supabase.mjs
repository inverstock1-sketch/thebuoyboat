// Real Storage retirement with synthetic users: local disposable GitHub CI only.
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {ORIGIN,localPublicConfig,localRoute,syntheticJpeg} from './tbb13-supabase.mjs';
import {disposable} from './tbb17-live-browser.mjs';
export const retirementChecks=Object.freeze([
 'Actual owner upload and two active listing references',
 'Active image cannot be removed directly or retired by owner',
 'Outsider cannot attach or retire another owner image',
 'Removing one listing preserves shared photo and queues sole photo',
 'Other account cannot see pending cleanup or delete queued image',
 'Owner removes queued bytes; public access fails and key cannot be reused',
 'Deleting last listing queues its photo and owner removes bytes',
 'Unattached upload can be retired with exact ownership and path checks',
 'Concurrent attachment and retirement cannot both succeed',
 'All test listing and photo references are cleaned up'
]);
export async function executeRetirement({statusFile,evidenceFile}){
 if(!disposable())throw Error('Disposable hosted CI required');
 const {key}=localPublicConfig(await readFile(statusFile,'utf8')),jpeg=syntheticJpeg();
 const r={stage:'TBB-18',commit:process.env.GITHUB_SHA,status:'FAIL',scope:'Actual local Storage and REST APIs, synthetic accounts and image bytes; no service role.',checks:[]};
 const save=()=>writeFile(evidenceFile,JSON.stringify(r,null,2)+'\n');
 const request=async(route,{token=key,method='GET',json,body,headers={}}={})=>{
  const h={apikey:key,Authorization:'Bearer '+token,...headers};if(json!==undefined){h['Content-Type']='application/json';body=JSON.stringify(json)}
  const res=await fetch(localRoute(route),{method,headers:h,body,redirect:'error',signal:AbortSignal.timeout(15000)});
  const bytes=Buffer.from(await res.arrayBuffer());let data;try{data=JSON.parse(bytes.toString('utf8'))}catch{data=null}
  return {ok:res.ok,status:res.status,data,bytes}
 };
 const must=(x,label)=>{assert(x.ok,label+' HTTP '+x.status);return x.data};
 const rest=(route,user,method='GET',json)=>request('/rest/v1/'+route,{token:user?.access_token,method,json,headers:{Prefer:'return=representation'}});
 const rpc=(name,user,json={})=>rest('rpc/'+name,user,'POST',json);
 const pending=async user=>must(await rpc('tbb_pending_photo_retirements',user),'Pending retirement');
 const retire=async(user,keys)=>must(await rpc('tbb_retire_unattached_photos',user,{keys}),'Retire');
 const upload=(user,n)=>request('/storage/v1/object/photos/'+n,{token:user.access_token,method:'POST',body:jpeg,headers:{'Content-Type':'image/jpeg','x-upsert':'false'}});
 const remove=(user,n)=>request('/storage/v1/object/photos',{token:user.access_token,method:'DELETE',json:{prefixes:[n]}});
 const photo=n=>request('/storage/v1/object/public/photos/'+n);
 const alive=async n=>{const x=await photo(n);return x.ok&&x.bytes.equals(jpeg)};
 const gone=async n=>[400,404].includes((await photo(n)).status);
 const keyname=()=>randomBytes(16).toString('hex')+'.jpg';
 const [a,b,c,d]=Array.from({length:4},keyname);
 const ref=n=>({a:n.slice(0,-4)});
 const doc=products=>({name:'Synthetic TBB18',products});
 const listing=(id,...names)=>({id,title:'Synthetic '+id,price:25,photos:names.map(ref)});
 let owner,other;
 const put=(user,data,method='PATCH')=>rest(method==='POST'?'sellers':'sellers?id=eq.'+user.user.id,user,method,method==='POST'?{id:user.user.id,data}:{data});
 const note=async(i,fn)=>{console.log('START '+retirementChecks[i]);try{await fn();r.checks.push({name:retirementChecks[i],status:'PASS'});console.log('PASS '+retirementChecks[i])}catch(e){r.checks.push({name:retirementChecks[i],status:'FAIL',reason:e.name==='AssertionError'?'Acceptance assertion failed':'Local service error'});console.log('FAIL '+retirementChecks[i]);await save();throw e}await save()};
 try{
  const accounts=[];
  for(const role of ['owner','other'])accounts.push(must(await request('/auth/v1/signup',{method:'POST',json:{email:'tbb18-'+role+'-'+randomBytes(8).toString('hex')+'@example.com',password:'Qa!'+randomBytes(18).toString('hex')}}),'Signup'));
  [owner,other]=accounts;
  await note(0,async()=>{for(const n of [a,b,c,d])must(await upload(owner,n),'Upload');assert(await alive(a)&&await alive(b));must(await put(owner,doc([listing('p1',a,b),listing('p2',a)]),'POST'),'Create listings');assert.deepEqual(await pending(owner),[])});
  await note(1,async()=>{await remove(owner,a);assert(await alive(a));assert.deepEqual(await retire(owner,[a]),[]);assert.deepEqual(await pending(owner),[])});
  await note(2,async()=>{const attempt=await put(other,doc([listing('foreign',a)]),'POST');assert(!attempt.ok&&attempt.status>=400&&attempt.status<500);assert.deepEqual(await retire(other,[c]),[]);assert.deepEqual(await pending(other),[]);assert(await alive(c))});
  await note(3,async()=>{must(await put(owner,doc([listing('p2',a)])),'Remove first listing');assert.deepEqual(await pending(owner),[b]);assert(await alive(a)&&await alive(b))});
  await note(4,async()=>{await remove(other,b);assert(await alive(b));assert.deepEqual(await pending(other),[]);const anon=await rpc('tbb_pending_photo_retirements',null);assert(!anon.ok&&(anon.status===401||anon.status===403||anon.status===404))});
  await note(5,async()=>{must(await remove(owner,b),'Remove queued bytes');assert(await gone(b));assert.deepEqual(await pending(owner),[]);const ru=await upload(owner,b);assert(!ru.ok&&ru.status>=400&&ru.status<500);assert(await gone(b));const rr=await put(owner,doc([listing('p2',a,b)]));assert(!rr.ok&&rr.status>=400&&rr.status<500)});
  await note(6,async()=>{must(await rest('sellers?id=eq.'+owner.user.id,owner,'DELETE'),'Delete last seller listing');assert.deepEqual(await pending(owner),[a]);must(await remove(owner,a),'Remove last photo');assert(await gone(a));assert.deepEqual(await pending(owner),[])});
  await note(7,async()=>{const bad=await rpc('tbb_retire_unattached_photos',owner,{keys:['../unsafe.jpg']});assert(!bad.ok&&bad.status>=400&&bad.status<500);assert.deepEqual(await retire(owner,[c]),[c]);must(await remove(owner,c),'Remove unattached photo');assert(await gone(c))});
  await note(8,async()=>{
   const [attached,claimed]=await Promise.all([put(owner,doc([listing('race',d)]),'POST'),rpc('tbb_retire_unattached_photos',owner,{keys:[d]})]);
   const retired=must(claimed,'Race retirement');assert(Array.isArray(retired));
   assert((attached.ok&&retired.length===0)||(!attached.ok&&attached.status>=400&&attached.status<500&&retired.length===1&&retired[0]===d),'Both actions allowed or unexpected service error');
   r.raceOutcome=attached.ok?'attachment-won':'retirement-won';
   if(attached.ok){assert(await alive(d));assert.deepEqual(await pending(owner),[]);must(await rest('sellers?id=eq.'+owner.user.id,owner,'DELETE'),'Remove race listing')}
   assert.deepEqual(await pending(owner),[d]);must(await remove(owner,d),'Remove race photo');assert(await gone(d));
  });
  await note(9,async()=>{assert.deepEqual(await pending(owner),[]);assert.deepEqual(await pending(other),[]);for(const n of [a,b,c,d])assert(await gone(n));const rows=must(await rest('seller_catalog?select=id',null),'Catalog');assert(!rows.some(x=>[owner.user.id,other.user.id].includes(x.id)))});
  r.status='PASS';
 }catch(e){r.reason=e.name==='AssertionError'?'Acceptance assertion failed':'Local service or initialization failed'}
 finally{r.passed=r.checks.filter(c=>c.status==='PASS').length;await save()}
 return r;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const [statusFile,evidenceFile]=process.argv.slice(2);if(![statusFile,evidenceFile].every(x=>x&&path.isAbsolute(x)))throw Error('Absolute temporary files required');
 const r=await executeRetirement({statusFile,evidenceFile});process.exitCode=r.status==='PASS'?0:1;
}
