import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {concurrencyChecks,sessionSql,raceVerdict} from '../tools/tbb12-concurrency.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('staged rate ledger is bounded, private, account-scoped and serializes on conflict',()=>{
 const s=read('supabase/staged/tbb12_message_rate.sql');
 assert.match(s,/sender_id uuid primary key references auth\.users\(id\) on delete cascade/);
 assert.match(s,/cardinality\(sent_at\) between 1 and 20/);
 assert.match(s,/enable row level security/);
 assert.match(s,/revoke all on table tbb_private\.message_rate_state from public, anon, authenticated, service_role/);
 assert.match(s,/on conflict\(sender_id\) do update\s*set sent_at = tbb_private\.append_message_event\(state\.sent_at,clock_timestamp\(\)\)/);
 assert.match(s,/t > event_time - interval '1 minute'/);
 assert.match(s,/cardinality\(recent\) >= 20[\s\S]*raise exception 'rate_limited'/);
 assert.match(s,/security definer set search_path = ''/);
 assert.match(s,/revoke all on function public\.on_message\(\) from public, anon, authenticated/);
});
test('migration seeds only recent timestamps and preserves inbox logic, no changes to client grants',()=>{
 const s=read('supabase/staged/tbb12_message_rate.sql');
 assert.match(s,/lock table public\.messages in share row exclusive mode/);
 assert.match(s,/row_number\(\) over\(partition by sender_id order by created_at desc,id desc\)/);
 assert.match(s,/where rn <= 20 group by sender_id/);
 assert.match(s,/on conflict\(sender_id\) do nothing/);
 assert.match(s,/update public\.conversations c set last_at = new\.created_at, last_body = left\(new\.body, 140\), last_sender = new\.sender_id/);
 assert.doesNotMatch(s,/\bgrant\s+(?:all|select|update|insert|delete|execute)/i);
});
test('concurrent sessions use same synthetic sender, distinct conversations, bounded statements, no early A commit',()=>{
 const a=sessionSql('A'),b=sessionSql('B');
 const sender='12000000-0000-4000-8000-000000000001';
 for(const s of [a,b]){assert(s.includes(sender));assert.match(s,/set local role authenticated/);assert.match(s,/set lock_timeout='15s'/)}
 assert(a.includes('12000000-0000-4000-8000-000000000011'));assert(b.includes('12000000-0000-4000-8000-000000000012'));
 assert.doesNotMatch(a,/commit;/);assert.match(b,/commit;/);assert.throws(()=>sessionSql('C'));
});
test('race verdict is fail-closed if the lock, exact process exits, or persisted counts are wrong',()=>{
 const a={exit:0},b={exit:3,stderr:'ERROR: rate_limited'},state='20|20|20|0|synthetic concurrent A|';
 assert.deepEqual(raceVerdict(a,b,true,state),{overlap:true,oneAccepted:true,persisted:true});
 assert.equal(raceVerdict(a,{exit:0},true,state).oneAccepted,false);
 assert.equal(raceVerdict(a,{exit:3,stderr:'unrelated error'},true,state).oneAccepted,false);
 assert.equal(raceVerdict(a,b,false,state).overlap,false);
 assert.equal(raceVerdict(a,b,true,'21|21').persisted,false);
});
test('lab guard and evidence require actual overlapping lock and cleanup; new SQL assertions are explicit',()=>{
 const fixture=read('tests/tbb12-concurrency-setup.sql'),sql=read('tests/tbb12-rate.test.sql'),runner=read('tools/tbb12-concurrency.mjs');
 assert.match(fixture,/TBB12_DISPOSABLE_CLUSTER_REQUIRED/);assert.match(fixture,/TBB12_REQUIRES_EMPTY_FIXTURE/);
 assert.match(fixture,/generate_series\(1,19\)/);assert.match(fixture,/commit;\s*$/);
 assert.match(sql,/TBB12_DISPOSABLE_CLUSTER_REQUIRED/);assert.match(sql,/rollback;\s*$/);
 assert.equal([...sql.matchAll(/(?:select|perform) tbb12_assert\.ok\(/g)].length,4);
 assert.equal(concurrencyChecks.length,3);
 assert.match(runner,/pg_blocking_pids\(b\.pid\)/);assert.match(runner,/b\.wait_event_type='Lock'/);
 assert(runner.indexOf('onPass(concurrencyChecks[0])')<runner.indexOf('a.commit();'));
 assert.match(runner,/delete from auth\.users where id in/);
});
