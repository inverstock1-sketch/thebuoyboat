// Called only after the parent proves its disposable cluster identity.
// Two real psql sessions, different conversations, one account, 19 prior messages.
import {spawn} from 'node:child_process';
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const buyer='12000000-0000-4000-8000-000000000001';
const convA='12000000-0000-4000-8000-000000000011',convB='12000000-0000-4000-8000-000000000012';
export const concurrencyChecks=Object.freeze([
 'two different conversations overlap on the same sender ledger lock',
 'only one concurrent twentieth message commits and the other is rate_limited',
 'exactly twenty persisted messages, one ledger, no rejected inbox update'
]);
export function sessionSql(which){
 const name=which==='A'?'tbb12_session_a':which==='B'?'tbb12_session_b':null;
 if(!name)throw Error('Unknown lab session');
 const cid=which==='A'?convA:convB;
 return [
  "set application_name='"+name+"';",
  "set statement_timeout='20s';",
  "set lock_timeout='15s';",
  "set idle_in_transaction_session_timeout='30s';",
  'begin;',
  "select set_config('request.jwt.claim.sub','"+buyer+"',true);",
  'set local role authenticated;',
  "insert into public.messages(conversation_id,sender_id,kind,body) values('"+cid+"','"+buyer+"','text','synthetic concurrent "+which+"');",
  ...(which==='A'?['select 120012;']:['commit;'])
 ].join('\n')+'\n';
}
export function raceVerdict(a,b,overlap,state){
 return {overlap:overlap===true,oneAccepted:a.exit===0&&b.exit===3&&/rate_limited/.test(b.stderr||''),persisted:state==='20|20|20|0|synthetic concurrent A|'};
}
function start(bin,args,env,sql,hold){
 const child=spawn(bin,args,{env,windowsHide:true,stdio:['pipe','pipe','pipe']});
 let stdout='',stderr='',finished=false;
 const done=new Promise(resolve=>{
  child.stdout.on('data',d=>{stdout=(stdout+d).slice(-6000)});
  child.stderr.on('data',d=>{stderr=(stderr+d).slice(-6000)});
  child.stdin.on('error',e=>{stderr=(stderr+' '+e.message).slice(-6000)});
  child.on('error',e=>{if(!finished){finished=true;resolve({exit:null,stdout,stderr:e.message})}});
  child.on('close',exit=>{if(!finished){finished=true;resolve({exit,stdout,stderr})}});
 });
 if(hold)child.stdin.write(sql);else child.stdin.end(sql);
 return {child,done,finished:()=>finished,commit(){child.stdin.end('commit;\n')}};
}
async function within(p,ms,label){
 let timer;try{return await Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(label+' timed out')),ms)})])}finally{clearTimeout(timer)}
}
async function waitFor(predicate,description,ms=10000){
 const end=Date.now()+ms;
 while(Date.now()<end){if(predicate())return;await delay(40)}
 throw Error(description+' not observed');
}
// psql is the parent's loopback-only, generated-user command runner. No other
// connection string or shell is accepted. The parent checked data_directory.
export async function runConcurrency({bin,args,env,psql,setupFile,onPass=()=>{}}){
 const guard=psql(['-A','-t','-c',"select scope from tbb_lab_guard.marker"]);
 if(guard.exit!==0||guard.stdout.trim()!=='TBB08_DISPOSABLE')throw Error('TBB12 disposable marker missing');
 const setup=psql(['-f',setupFile]);if(setup.exit!==0)throw Error('Concurrency fixture setup failed: '+(setup.stderr||setup.error||'').slice(-1500));
 const q=sql=>{const r=psql(['-A','-t','-c',sql]);if(r.exit!==0)throw Error('Concurrency inspection failed: '+(r.stderr||r.error||'').slice(-800));return r.stdout.trim()};
 let a,b;
 try{
  // Session A waits without committing. Check *server* state, not sleep timing.
  a=start(bin,args,env,sessionSql('A'),true);
  await waitFor(()=>{if(a.finished())throw Error('First session exited before holding transaction');return q("select exists(select 1 from pg_stat_activity where application_name='tbb12_session_a' and state='idle in transaction' and query like 'select 120012%')")==='t'},'First transaction idle with uncommitted message');
  b=start(bin,args,env,sessionSql('B'),false);
  await waitFor(()=>{if(b.finished())throw Error('Second session completed without an observed blocking lock');return q("select exists(select 1 from pg_stat_activity b join pg_stat_activity a on a.pid=any(pg_blocking_pids(b.pid)) where a.application_name='tbb12_session_a' and b.application_name='tbb12_session_b' and b.wait_event_type='Lock')")==='t'},'Simultaneous sender-row lock');
  onPass(concurrencyChecks[0]);
  a.commit();
  const [ar,br]=await within(Promise.all([a.done,b.done]),15000,'Parallel transactions');
  const state=q("select (select count(*) from public.messages)||'|'||(select cardinality(sent_at) from tbb_private.message_rate_state where sender_id='"+buyer+"')||'|'||(select count(*) from public.messages where conversation_id='"+convA+"')||'|'||(select count(*) from public.messages where conversation_id='"+convB+"')||'|'||(select last_body from public.conversations where id='"+convA+"')||'|'||(select last_body from public.conversations where id='"+convB+"')");
  const result=raceVerdict(ar,br,true,state);
  if(!result.oneAccepted)throw Error('Expected first commit and second rate_limited rollback; exit codes '+ar.exit+', '+br.exit+'; '+br.stderr.slice(-1000));
  onPass(concurrencyChecks[1]);
  if(!result.persisted)throw Error('Persisted count, ledger or inbox mismatch: '+state);
  onPass(concurrencyChecks[2]);
 }finally{
  for(const s of [a,b].filter(Boolean))if(!s.finished()){try{s.child.stdin.destroy();s.child.kill()}catch{}}
  await within(Promise.all([a,b].filter(Boolean).map(s=>s.done)),5000,'Close temporary psql clients');
 }
 // Only these synthetic users; FK cascades remove all test messages and ledger.
 const cleaned=psql(['-c',"delete from auth.users where id in ('"+buyer+"','12000000-0000-4000-8000-000000000002','12000000-0000-4000-8000-000000000003')"]);
 if(cleaned.exit!==0||q("select (select count(*) from auth.users)::text||'|'||(select count(*) from tbb_private.message_rate_state)::text")!=='0|0')throw Error('Synthetic fixture cleanup failed');
 return {status:'PASS',observedLock:true,accepted:1,rateLimited:1,cleanup:'PASS'};
}
