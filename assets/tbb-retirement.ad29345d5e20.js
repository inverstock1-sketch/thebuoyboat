// TBB-20: owner-scoped retirement extension. No connection settings, keys or business data.
(()=>{
 if(typeof sessionSnapshot!=="function"||typeof sessionCurrent!=="function"||typeof delItem!=="function"||typeof saveEdit!=="function"||typeof loadSellers!=="function")return;
 Object.assign(T.es,{photoCleanupPending:"La retirada de fotos sigue pendiente; se reintentará al iniciar sesión.",photoOrphanPending:"No se pudo confirmar la limpieza de las fotos nuevas. Revisión pendiente.",photoSaveBusy:"Espera a que termine el guardado actual."});
 Object.assign(T.en,{photoCleanupPending:"Photo retirement is pending; it will retry on sign-in.",photoOrphanPending:"Cleanup of newly uploaded photos could not be confirmed. Review pending.",photoSaveBusy:"Wait for the current save to finish."});
async function flushRetiredPhotos(session=sessionSnapshot()){
 if(!session.sb||!session.uid||!sessionCurrent(session))return false;
 try{
  const read=async()=>{
   if(!sessionCurrent(session))return null;
   const pending=await session.sb.rpc("tbb_pending_photo_retirements");
   if(!sessionCurrent(session)||pending.error||!Array.isArray(pending.data)||pending.data.length>50||pending.data.some(k=>typeof k!=="string"||! /^[0-9a-f]{32}\.jpg$/.test(k)))return null;
   return [...new Set(pending.data)];
  };
  let keys=await read();
  if(!keys)return false;
  // Bounded work: at most four batches (200 distinct keys per pass).
  // Re-read the owner-only ledger after each successful Storage call.
  for(let batch=0;batch<4&&keys.length;batch++){
   if(!sessionCurrent(session))return false;
   const removed=await session.sb.storage.from("photos").remove(keys);
   if(!sessionCurrent(session)||removed.error)return false;
   const remaining=await read();
   if(!remaining||remaining.some(k=>keys.includes(k)))return false;
   keys=remaining;
  }
  return sessionCurrent(session)&&keys.length===0;
 }catch(e){return false}
}
let retirementInFlight=null;
function retryRetiredPhotos(session=sessionSnapshot(),warn=false){
 if(!session.sb||!session.uid||!sessionCurrent(session))return;
 if(retirementInFlight&&sessionCurrent(retirementInFlight.session)){
  retirementInFlight.again=true;retirementInFlight.warn||=warn;return;
 }
 const job={session,again:false,warn};
 retirementInFlight=job;
 // Coalesce simultaneous publication/sign-in cleanup. No unbounded retries.
 void (async()=>{
  let ok=false;
  for(let pass=0;pass<2;pass++){
   job.again=false;ok=await flushRetiredPhotos(session);
   if(!job.again||!ok||!sessionCurrent(session))break;
  }
  if(job.again)ok=false;
  if(!ok&&job.warn&&sessionCurrent(session))toast(t("photoCleanupPending"));
 })().finally(()=>{if(retirementInFlight===job)retirementInFlight=null});
}

 // Failed publication cleanup: only exact newly uploaded object names
 // returned to the originating operation. Never scan or delete arbitrary
 // bucket contents; the owner-scoped server RPC independently checks that
 // no listing references the object, including writes in another tab.
 async function retireFailedUploads(session,keys){
  if(!sessionCurrent(session)||!session.uid||!session.sb||!keys.length)return;
  const unique=[...new Set(keys)];
  if(unique.length>20||unique.some(k=>typeof k!=="string"||! /^[0-9a-f]{32}\.jpg$/.test(k)))return;
  try{
   const r=await session.sb.rpc("tbb_retire_unattached_photos",{keys:unique});
   if(!sessionCurrent(session))return;
   if(r.error||!Array.isArray(r.data)||r.data.some(k=>!unique.includes(k)))throw Error("retirement_not_confirmed");
   if(r.data.length)retryRetiredPhotos(session,true);
  }catch(e){if(sessionCurrent(session))toast(t("photoOrphanPending"))}
 }
 let uploadOperation=null;
 async function trackListingWrite(fn,self,args){
  const session=sessionSnapshot(),assets=LIVE.assets;
  if(!sessionCurrent(session)||!session.uid||!session.sb||!assets||typeof assets.upload!=="function")return fn.apply(self,args);
  if(uploadOperation&&sessionCurrent(uploadOperation.session)){
   toast(t("photoSaveBusy"));return false;
  }
  // An older session may have an upload still in flight. Do not nest its
  // wrapper or allow it to restore over the new session's active wrapper.
  const original=uploadOperation&&uploadOperation.assets===assets&&assets.upload===uploadOperation.wrapper?uploadOperation.original:assets.upload;
  const op={session,assets,original,keys:new Set(),wrapper:null};
  op.wrapper=async function(){
   const result=await original.apply(this,arguments);
   if(sessionCurrent(session)&&result&&typeof result.id==="string"&&/^[0-9a-f]{32}$/.test(result.id))op.keys.add(result.id+".jpg");
   return result;
  };
  uploadOperation=op;assets.upload=op.wrapper;
  let result;
  try{result=await fn.apply(self,args);return result}
  finally{
   if(assets.upload===op.wrapper)assets.upload=original;
   if(uploadOperation===op)uploadOperation=null;
   // Core returns true only for a successful save. An uncertain outcome
   // still requires the independent reference guard in the server RPC.
   if(result!==true&&sessionCurrent(session)&&op.keys.size)void retireFailedUploads(session,[...op.keys]);
  }
 }

 // The existing frontend is left byte-for-byte unchanged. The server ledger
 // is the sole authority for retirement; newly uploaded keys are checked by the
 // server only after an unsuccessful write.
 const originalDelete=delItem, originalEdit=saveEdit, originalLoad=loadSellers;
 if(typeof liveAdd==="function"){const originalAdd=liveAdd;liveAdd=async function(){return trackListingWrite(originalAdd,this,arguments)}}
 const oncePerSession=()=>{
  if(LIVE.uid&&LIVE.sb&&LIVE.status==="ok"&&LIVE.photoCleanupEpoch!==LIVE.sessionEpoch){
   LIVE.photoCleanupEpoch=LIVE.sessionEpoch;retryRetiredPhotos();
  }
 };
 delItem=async function(rid,kind,u){
  const session=sessionSnapshot();
  const own=u===session.uid&&LIVE.me&&Array.isArray(LIVE.me[kind])?LIVE.me[kind].find(x=>sid(x.id)===rid):null;
  const warn=!!(own&&photosOf(own).some(f=>f&&f.a));
  const result=await originalDelete.apply(this,arguments);
  if(sessionCurrent(session)&&session.uid===u&&warn&&LIVE.me&&Array.isArray(LIVE.me[kind])&&!LIVE.me[kind].some(x=>sid(x.id)===rid))retryRetiredPhotos(session,true);
  return result;
 };
 saveEdit=async function(){
  const session=sessionSnapshot(),warn=!!(S.edit?.gone?.some(f=>f&&f.a));
  const result=await trackListingWrite(originalEdit,this,arguments);
  if(result&&warn&&sessionCurrent(session))retryRetiredPhotos(session,true);
  return result;
 };
 // A catalog load can already be in flight because the core initializes
 // before this deferred script. Preserve its sequence counter: the core
 // compares it through the global loadSellers binding when its REST call
 // returns. Dropping that value silently strands LIVE.status at "loading".
 const pendingSeq=originalLoad.seq;
 loadSellers=async function(){const result=await originalLoad.apply(this,arguments);oncePerSession();return result};
 if(Number.isSafeInteger(pendingSeq))loadSellers.seq=pendingSeq;
 oncePerSession();
 // Also cover a signed-in refresh where the core started the load before
 // the wrapper was installed. Bound the wait to the original session.
 const initial=sessionSnapshot();
 if(initial.uid&&LIVE.status==="loading"){
  let remaining=40;
  const checkInitial=()=>{
   if(!sessionCurrent(initial))return;
   if(LIVE.status==="ok"){oncePerSession();return}
   if(LIVE.status==="loading"&&--remaining>0)setTimeout(checkInitial,250);
  };
  setTimeout(checkInitial,250);
 }
})();
