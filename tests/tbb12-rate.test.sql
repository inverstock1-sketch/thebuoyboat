-- TBB-12: synthetic sliding-window checks. Disposable fixture only. Always rollback.
begin;
do $$ begin
 if to_regclass('tbb_lab_guard.marker') is null then raise exception 'TBB12_DISPOSABLE_CLUSTER_REQUIRED'; end if;
 if not exists(select 1 from tbb_lab_guard.marker where scope='TBB08_DISPOSABLE') then raise exception 'TBB12_DISPOSABLE_CLUSTER_REQUIRED'; end if;
end $$;
create schema tbb12_assert;
create function tbb12_assert.ok(actual boolean,name text) returns void language plpgsql as $$
begin
 if actual is distinct from true then raise exception 'TBB12_FAIL: %',name; end if;
 raise notice 'TBB12_PASS: %',name;
end $$;
select tbb12_assert.ok(
 tbb_private.append_message_event(array['2026-01-01 00:00:00+00'::timestamptz,'2026-01-01 00:00:01+00'::timestamptz],'2026-01-01 00:01:00+00'::timestamptz)
 = array['2026-01-01 00:00:01+00'::timestamptz,'2026-01-01 00:01:00+00'::timestamptz],
 'events at or before the sliding sixty-second cutoff expire');
select tbb12_assert.ok(cardinality(tbb_private.append_message_event(array_fill('2026-01-01 00:00:01+00'::timestamptz,array[19]),'2026-01-01 00:00:20+00'::timestamptz))=20,
 'twentieth message remains allowed');
do $$ begin
 begin
  perform tbb_private.append_message_event(array_fill('2026-01-01 00:00:01+00'::timestamptz,array[20]),'2026-01-01 00:00:20+00'::timestamptz);
  raise exception 'limit_not_enforced';
 exception when raise_exception then if sqlerrm <> 'rate_limited' then raise; end if; end;
 perform tbb12_assert.ok(true,'twenty-first event fails with existing client rate_limited error');
end $$;
select tbb12_assert.ok(
 not has_table_privilege('anon','tbb_private.message_rate_state','SELECT,INSERT,UPDATE,DELETE')
 and not has_table_privilege('authenticated','tbb_private.message_rate_state','SELECT,INSERT,UPDATE,DELETE')
 and not has_function_privilege('authenticated','tbb_private.append_message_event(timestamptz[],timestamptz)','EXECUTE')
 and not has_function_privilege('anon','public.on_message()','EXECUTE'),
 'ledger and trigger helpers cannot be read or modified by client roles');
rollback;
