import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8');
const core=readFileSync(new URL(html.match(/data-tbb-bundle="core" src="\/([^"]+)"/)[1],root),'utf8');
const part=(start,end)=>{const i=core.indexOf(start),j=core.indexOf(end,i+start.length);assert(i>=0&&j>i);return core.slice(i,j)};
const helpers=part('const sessionSnapshot=','const boats=');
const queue=part('function saveMe(){','function ensureMe(){');
const priv=part('async function loadPriv(){','Object.assign(T.es,{dobD:');
const convs=part('async function loadConvs(){','function msgBadge(){');
const logout=part("async function signOutCurrent(){",'document.addEventListener("click",e=>{if(!e.target.closest(".acct-wrap"))');
const reset=part('function resetPrivateSession(){','async function loadSellers(){');
const chats=part('function currentChat(','function findItem(kind,id){')+part('async function ensureConv(','async function sendOffer(v){');
const wa=part('function waLink(phone,title){','function openBoat(id){');
function deferred(){let resolve,reject;const promise=new Promise((ok,no)=>{resolve=ok;reject=no});return {promise,resolve,reject}}
function base(extra={}){
 const LIVE={sb:{},uid:'A',sessionEpoch:1,q:Promise.resolve(),on:true,status:'ok',me:{name:'A',city:'Miami',products:[],boats:[]},ref:{set:async()=>{}},priv:null};
 const S={plan:{id:'free'}},toasts=[];
 const context=vm.createContext({LIVE,S,location:{hostname:'thebuoyboat.com'},toast:s=>toasts.push(s),t:k=>k,clearTimeout,setTimeout,...extra});
 vm.runInContext(helpers,context);
 return {LIVE,S,context,toasts,run:s=>vm.runInContext(s,context),switchTo(uid){LIVE.uid=uid;LIVE.sessionEpoch++;LIVE.sb={};LIVE.q=Promise.resolve()}};
}
test('queued old seller write never executes against the new account',async()=>{
 const h=base(),gate=deferred(),writes=[];
 h.LIVE.q=gate.promise;h.LIVE.ref={set:async b=>writes.push(['A',b])};
 vm.runInContext(queue,h.context);
 const pending=h.run('saveMe()');
 h.switchTo('B');h.LIVE.me={name:'B',city:'B'};h.LIVE.ref={set:async b=>writes.push(['B',b])};
 gate.resolve();assert.equal(await pending,false);assert.deepEqual(writes,[]);
 assert.equal(await h.run('saveMe()'),true);assert.equal(writes[0][0],'B');assert.equal(writes[0][1].name,'B');
});
test('queued write snapshots original payload; unshared account phone excluded',async()=>{
 const h=base(),gate=deferred(),writes=[];
 h.LIVE.q=gate.promise;h.LIVE.me.products=[{title:'Original',phone:'private',ph:0},{title:'Public',phone:'public',ph:1}];
 h.LIVE.ref={set:async b=>writes.push(b)};vm.runInContext(queue,h.context);
 const pending=h.run('saveMe()');h.LIVE.me.products[0].title='Later change';gate.resolve();
 assert.equal(await pending,true);assert.equal(writes[0].products[0].title,'Original');assert.equal(writes[0].products[0].phone,'');assert.equal(writes[0].products[1].phone,'public');
});
test('in-flight write completing after an account changes cannot report success to the new account',async()=>{
 const h=base(),gate=deferred(),started=deferred();h.LIVE.ref={set:()=>{started.resolve();return gate.promise}};
 vm.runInContext(queue,h.context);const pending=h.run('saveMe()');await started.promise;h.switchTo('B');gate.resolve();assert.equal(await pending,false);
});
test('same-account logout and relogin invalidates a delayed private profile',async()=>{
 const gate=deferred(),h=base();h.LIVE.sb.from=()=>({select(){return this},eq(){return this},maybeSingle(){return gate.promise}});
 vm.runInContext(priv,h.context);const pending=h.run('loadPriv()');
 h.LIVE.sessionEpoch+=2;h.LIVE.priv={id:'A',full_name:'Fresh'};gate.resolve({data:{id:'A',full_name:'STALE'},error:null});await pending;
 assert.equal(h.LIVE.priv.full_name,'Fresh');
});
test('profile response must belong to current account',async()=>{
 const h=base();h.LIVE.sb.from=()=>({select(){return this},eq(){return this},maybeSingle(){return Promise.resolve({data:{id:'B',full_name:'Not A'},error:null})}});
 vm.runInContext(priv,h.context);await h.run('loadPriv()');assert.equal(h.LIVE.priv,null);
});
test('inbox rejects late response from older session and foreign conversations',async()=>{
 const old=deferred(),msg={uid:'A',convs:[]},nodes={'#modal':{dataset:{}},'#scrim':{hidden:true}},h=base({MSG:msg,$:s=>nodes[s],msgBadge:()=>{},openInbox:()=>{}});
 h.LIVE.sb.from=()=>({select(){return this},order(){return this},limit(){return old.promise}});
 vm.runInContext(convs,h.context);const pending=h.run('loadConvs()');
 h.switchTo('B');msg.uid='B';msg.convs=[{id:'new',buyer_id:'B'}];old.resolve({data:[{id:'old',buyer_id:'A'}],error:null});
 assert.equal(await pending,false);assert.equal(msg.convs[0].id,'new');
 h.LIVE.sb.from=()=>({select(){return this},order(){return this},limit(){return Promise.resolve({data:[{id:'foreign',buyer_id:'A',seller_id:'C'},{id:'mine',buyer_id:'A',seller_id:'B'}],error:null})}});
 assert.equal(await h.run('loadConvs()'),true);assert.equal(msg.convs.length,1);assert.equal(msg.convs[0].id,'mine');
});
test('account switch immediately clears private UI and transient data, not public catalog',()=>{
 const nodes={};for(const id of ['modal','scrim','acctMenu','nfBar','toast','sellForm','prodForm','rentForm','bizForm','adForm','editBar','pPhotoN'])nodes['#'+id]={dataset:{id:'old',kind:'chat'},innerHTML:'old private',textContent:'old private',hidden:false,reset(){this.resetCalled=true}};
 const MSG={uid:'A',convs:[{id:'private'}],ch:{},pending:{},chatSeq:1},NF={uid:'A',sub:{},key:'old',email:false,busy:true};
 let removed=0,cleared=0,rendered=0;
 const timers=[];
 const h=base({MSG,NF,NFopen:{cid:"old"},$:s=>nodes[s],SUPA:{adminIds:[]},clearAfter:()=>cleared++,closeMenu:()=>{},document:{body:{classList:{remove(){}}}},render:()=>rendered++,setTimeout:f=>{timers.push(f)}});
 h.LIVE.sb.removeChannel=()=>removed++;h.LIVE.db={doc:p=>({path:p})};h.LIVE.prods=[{id:'public',mine:true}];h.LIVE.priv={full_name:'secret'};h.S.edit={rid:'private'};
 vm.runInContext(reset,h.context);h.run('setSession({user:{id:"B",email:"b@example.invalid"}})');
 assert.equal(h.LIVE.uid,'B');assert.equal(h.LIVE.sessionEpoch,2);assert.equal(h.LIVE.priv,null);assert.equal(h.LIVE.me,null);assert.equal(h.LIVE.prods[0].id,'public');assert.equal(h.LIVE.prods[0].mine,false);
 assert.equal(MSG.uid,null);assert.equal(MSG.convs.length,0);assert.equal(NF.sub,null);assert.equal(removed,1);assert.equal(cleared,1);assert.equal(rendered,1);assert(nodes['#scrim'].hidden);assert.equal(nodes['#modal'].innerHTML,'');assert(nodes['#prodForm'].resetCalled);assert.equal(h.S.edit,null);assert.equal(h.LIVE.ref.path,'sellers/B');
});
test('first guest sign-in preserves pending intended action and modal',()=>{
 const MSG={},NF={},h=base({MSG,NF,$:()=>null,SUPA:{adminIds:[]},clearAfter:()=>{throw Error('guest action cleared')},setTimeout:()=>{},render:()=>{throw Error('guest modal re-rendered')}});
 h.LIVE.uid=null;h.LIVE.after={a:'chat'};h.LIVE.db={doc:p=>p};
 vm.runInContext(reset,h.context);h.run('setSession({user:{id:"A"}})');assert.equal(h.LIVE.after.a,'chat');assert.equal(h.LIVE.uid,'A');
});
function chatHarness(){
 const node={dataset:{kind:'chat',id:'c'}},scrim={hidden:false},MSG={uid:'A',convs:[{id:'c',buyer_id:'A',seller_id:'B'}],chatSeq:1,pending:null};
 const bubbles=[],writes=[],marks=[];
 const h=base({MSG,$:s=>s==='#modal'?node:scrim,otherName:()=> 'seller',chatShell:(_t,_w,c)=>{node.dataset.id=c;MSG.chatSeq++},addBubble:m=>bubbles.push(m),convUnread:()=>true,openInbox:()=>{},loadConvs:()=>{},nfAnnounce:()=>{},myName:()=> 'A'});
 vm.runInContext(chats,h.context);
 return {...h,node,scrim,MSG,bubbles,writes,marks};
}
test('late chat history cannot paint another session or mark it read',async()=>{
 const h=chatHarness(),gate=deferred();h.LIVE.sb.from=()=>({select(){return this},eq(){return this},order(){return this},limit(){return gate.promise}});
 h.LIVE.sb.rpc=(_k,a)=>{h.marks.push(a);return Promise.resolve({})};
 const pending=h.run('openChat("c")');h.switchTo('B');h.MSG.uid='B';gate.resolve({data:[{conversation_id:'c',body:'private A'}]});await pending;
 assert.equal(h.bubbles.length,0);assert.equal(h.marks.length,0);
});
test('conversation selected before account switch cannot send as the new account',async()=>{
 const h=chatHarness(),gate=deferred();h.node.dataset.id='';h.MSG.pending={key:'p:1',seller:'B',title:'Filter',sname:'B'};
 h.LIVE.sb.from=table=>({insert(v){h.writes.push({table,v});return this},select(){return this},single(){return gate.promise}});
 const pending=h.run('sendMsg("test","text")');h.switchTo('C');h.MSG.uid='C';
 gate.resolve({data:{id:'test',buyer_id:'A',seller_id:'B',item_key:'p:1'},error:null});
 assert.equal(await pending,false);assert.equal(h.writes.length,1);assert.equal(h.writes[0].table,'conversations');assert.equal(h.writes[0].v.buyer_id,'A');assert.equal(h.bubbles.length,0);
});
test('successful message goes to current participant only, blocked if modal is closed',async()=>{
 const h=chatHarness();h.LIVE.sb.from=table=>({insert(v){h.writes.push({table,v});return this},select(){return this},single(){return Promise.resolve({data:{id:1},error:null})}});
 assert.equal(await h.run('sendMsg("hello","text")'),true);assert.equal(h.writes[0].v.sender_id,'A');assert.equal(h.writes[0].v.conversation_id,'c');
 h.scrim.hidden=true;assert.equal(await h.run('sendMsg("closed","text")'),false);assert.equal(h.writes.length,1);
});
test('when backend is absent, only loopback can locally save; loading/error prevents live publication',()=>{
 const h=base();h.LIVE.on=false;assert.equal(h.run('canPublish()'),false);
 h.context.location.hostname='127.0.0.1';assert.equal(h.run('canPublish()'),true);
 h.LIVE.on=true;h.LIVE.status='error';assert.equal(h.run('canPublish()'),false);
 h.LIVE.status='loading';assert.equal(h.run('canPublish()'),false);
 h.LIVE.status='ok';assert.equal(h.run('canPublish()'),true);
 assert(core.includes('Saved only in this local preview. Not published online.'));
 for(const id of ['sellForm','prodForm','rentForm','bizForm','adForm'])assert(core.includes('$("#'+id+'").addEventListener("submit",async e=>{e.preventDefault();if(!requirePublish())return;'));
});
test('US 10-digit contacts including 407 receive +1; international prefixes and Venezuelan mode preserved',()=>{
 const h=base({MARKET:'mia',t:()=>x=>x});vm.runInContext(wa,h.context);
 assert.match(h.run('waLink("4075550100","")'),/^https:\/\/wa.me\/14075550100\?/);
 assert.match(h.run('waLink("+58 414 555 0100","")'),/^https:\/\/wa.me\/584145550100\?/);
 assert.match(h.run('waLink("0044 20 7946 0958","")'),/^https:\/\/wa.me\/442079460958\?/);
 h.context.MARKET='vz';assert.match(h.run('waLink("04145550100","")'),/^https:\/\/wa.me\/584145550100\?/);
 assert.equal(h.run('waLink("123","")'),'');
 assert(core.includes('P.country||(MARKET==="mia"?"United States":"Venezuela")'));
});

test('failed logout does not pretend session is closed; delayed logout cannot clear a later account',async()=>{
 let closed=0;const gate=deferred(),h=base({NF:{sub:null},$:()=>({hidden:false}),setSession:()=>closed++,loadSellers:()=>{}});
 h.LIVE.sb.auth={signOut:async()=>({error:{message:'failed'}})};vm.runInContext(logout,h.context);
 assert.equal(await h.run('signOutCurrent()'),false);assert.equal(closed,0);
 h.LIVE.sb.auth={signOut:()=>gate.promise};const pending=h.run('signOutCurrent()');h.switchTo('B');gate.resolve({error:null});
 assert.equal(await pending,false);assert.equal(closed,0);assert.equal(h.LIVE.uid,'B');
});
