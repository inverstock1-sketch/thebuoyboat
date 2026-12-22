// TBB-19: owner-scoped retirement extension. No connection settings, keys or business data.
(()=>{
 if(typeof sessionSnapshot!=="function"||typeof sessionCurrent!=="function"||typeof delItem!=="function"||typeof saveEdit!=="function"||typeof loadSellers!=="function")return;
 Object.assign(T.es,{photoCleanupPending:"Anuncio guardado. La retirada de fotos sigue pendiente; se reintentará al iniciar sesión."});
 Object.assign(T.en,{photoCleanupPending:"Listing saved. Photo retirement is pending; it will retry on sign-in."});
async function flushRetiredPhotos(session=sessionSnapshot()){
 if(!session.sb||!session.uid||!sessionCurrent(session))return false;
 try{
  const read=()=>session.sb.rpc("tbb_pending_photo_retirements");
  const pending=await read();if(!sessionCurrent(session)||pending.error||!Array.isArray(pending.data)||pending.data.length>50||pending.data.some(k=>typeof k!=="string"||! /^[0-9a-f]{32}\.jpg$/.test(k)))return false;
  const keys=[...new Set(pending.data)];if(!keys.length)return true;
  const removed=await session.sb.storage.from("photos").remove(keys);
  if(!sessionCurrent(session)||removed.error)return false;
  const remaining=await read();return sessionCurrent(session)&&!remaining.error&&Array.isArray(remaining.data)&&!remaining.data.some(k=>keys.includes(k));
 }catch(e){return false}
}
function retryRetiredPhotos(session=sessionSnapshot(),warn=false){
 if(!session.sb||!session.uid||!sessionCurrent(session))return;
 // A pending cleanup is not a failed listing save. Retry only against the
 // current authenticated session; never delay logout or call privileged APIs.
 void flushRetiredPhotos(session).then(ok=>{if(!ok&&warn&&sessionCurrent(session))toast(t("photoCleanupPending"))});
}

 // The existing frontend is left byte-for-byte unchanged. The server ledger
 // is the sole authority for retirement; a failed listing write queues nothing.
 const originalDelete=delItem, originalEdit=saveEdit, originalLoad=loadSellers;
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
  const result=await originalEdit.apply(this,arguments);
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
