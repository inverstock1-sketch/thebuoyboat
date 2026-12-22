-- TBB-08. Disposable fixture cluster only, synthetic records, always rollback.
-- This evaluates PostgreSQL SQL/RLS, NOT Supabase Auth/HTTP/Storage/Realtime services.
begin;
do $$ begin
 if to_regclass('tbb_lab_guard.marker') is null then raise exception 'TBB08_DISPOSABLE_CLUSTER_REQUIRED'; end if;
 if not exists(select 1 from tbb_lab_guard.marker where scope='TBB08_DISPOSABLE') then raise exception 'TBB08_DISPOSABLE_CLUSTER_REQUIRED'; end if;
end $$;
create schema tbb08_assert;
create function tbb08_assert.ok(actual boolean, name text) returns void language plpgsql as $$
begin
 if actual is distinct from true then raise exception 'TBB08_FAIL: %',name; end if;
 raise notice 'TBB08_PASS: %',name;
end $$;
grant usage on schema tbb08_assert to anon,authenticated,service_role;
grant execute on function tbb08_assert.ok(boolean,text) to anon,authenticated,service_role;

insert into auth.users(id,aud,role,email) values
 ('a0000000-0000-4000-8000-000000000001','authenticated','authenticated','buyer-a@example.invalid'),
 ('b0000000-0000-4000-8000-000000000002','authenticated','authenticated','buyer-b@example.invalid'),
 ('c0000000-0000-4000-8000-000000000003','authenticated','authenticated','buyer-c@example.invalid'),
 ('d0000000-0000-4000-8000-000000000004','authenticated','authenticated','admin-d@example.invalid');
insert into public.admins(id) values ('d0000000-0000-4000-8000-000000000004');

select set_config('request.jwt.claim.sub','a0000000-0000-4000-8000-000000000001',true);
set local role authenticated;
insert into public.sellers(id,data) values
 ('a0000000-0000-4000-8000-000000000001','{"name":"QA A","phone":"PRIVATE-A","products":[{"id":"qa-pump","title":"Synthetic pump","price":20,"ph":0,"phone":"PRIVATE-A","internal":{"email":"PRIVATE-A"}}]}');
insert into public.profiles_private(id,full_name,phone) values ('a0000000-0000-4000-8000-000000000001','Synthetic A','5550100');
select tbb08_assert.ok((select count(*) from public.sellers)=1 and (select count(*) from public.profiles_private)=1,'owner can create and read own profile and listing');
reset role;
set local role anon;
select tbb08_assert.ok((select count(*) from public.seller_catalog)=1 and not exists(select 1 from public.seller_catalog where data::text like '%PRIVATE-A%'),'anonymous sanitized catalog');
do $$ begin
 begin perform 1 from public.sellers; raise exception 'raw seller read unexpectedly permitted'; exception when insufficient_privilege then null; end;
 begin perform 1 from public.profiles_private; raise exception 'private profile read unexpectedly permitted'; exception when insufficient_privilege then null; end;
 begin perform 1 from public.messages; raise exception 'message read unexpectedly permitted'; exception when insufficient_privilege then null; end;
 perform tbb08_assert.ok(true,'anonymous raw seller, profile and message access denied');
end $$;
reset role;

select set_config('request.jwt.claim.sub','b0000000-0000-4000-8000-000000000002',true);
set local role authenticated;
insert into public.profiles_private(id,full_name,phone) values ('b0000000-0000-4000-8000-000000000002','Synthetic B','5550101');
select tbb08_assert.ok((select count(*) from public.profiles_private)=1 and (select count(*) from public.sellers)=0 and (select count(*) from public.seller_catalog)=1,'different authenticated user sees only own private data and public catalog');
do $$ declare n bigint; begin
 update public.sellers set data='{}' where id='a0000000-0000-4000-8000-000000000001'; get diagnostics n=row_count;
 perform tbb08_assert.ok(n=0,'different user cannot update seller row');
 delete from public.sellers where id='a0000000-0000-4000-8000-000000000001'; get diagnostics n=row_count;
 perform tbb08_assert.ok(n=0,'different user cannot delete seller row');
 begin insert into public.sellers(id,data) values('c0000000-0000-4000-8000-000000000003','{}'); raise exception 'spoof seller insert unexpectedly permitted'; exception when insufficient_privilege then null; end;
 perform tbb08_assert.ok(true,'different user cannot create seller on behalf of another account');
end $$;

-- Buyer can start a conversation through public catalog without viewing raw seller data.
insert into public.conversations(item_key,item_title,buyer_id,seller_id,buyer_name,seller_name)
 values('qa-pump','Synthetic pump','b0000000-0000-4000-8000-000000000002','a0000000-0000-4000-8000-000000000001','QA B','QA A');
insert into public.messages(conversation_id,sender_id,kind,body)
 select id,'b0000000-0000-4000-8000-000000000002','text','Synthetic inquiry' from public.conversations where item_key='qa-pump';
select tbb08_assert.ok((select count(*) from public.messages)=1 and (select last_body from public.conversations where item_key='qa-pump')='Synthetic inquiry','buyer can send and inbox summary is maintained');
do $$ begin
 begin insert into public.messages(conversation_id,sender_id,kind,body,created_at)
   select id,'b0000000-0000-4000-8000-000000000002','text','forged timestamp',now()-interval '1 day' from public.conversations; raise exception 'timestamp write unexpectedly permitted';
 exception when insufficient_privilege then null; end;
 begin insert into public.messages(conversation_id,sender_id,kind,body)
   select id,'a0000000-0000-4000-8000-000000000001','text','forged sender' from public.conversations; raise exception 'sender spoof unexpectedly permitted';
 exception when insufficient_privilege then null; end;
 perform tbb08_assert.ok(true,'message sender spoof and client timestamp denied');
end $$;
reset role;
select set_config('tbb08.conversation_id',(select id::text from public.conversations where item_key='qa-pump'),true);

select set_config('request.jwt.claim.sub','c0000000-0000-4000-8000-000000000003',true);
set local role authenticated;
select tbb08_assert.ok(not exists(select 1 from public.messages) and not exists(select 1 from public.conversations),'third party cannot read private inbox');
do $$ begin
 begin insert into public.messages(conversation_id,sender_id,kind,body)
 values(current_setting('tbb08.conversation_id')::uuid,'c0000000-0000-4000-8000-000000000003','text','outsider message');
 raise exception 'outsider write unexpectedly permitted'; exception when insufficient_privilege then null; end;
 perform public.mark_read(current_setting('tbb08.conversation_id')::uuid);
 perform tbb08_assert.ok(true,'third party cannot send; mark_read invocation returns without permitting access');
end $$;
reset role;
select tbb08_assert.ok((select seller_read_at='epoch'::timestamptz from public.conversations where item_key='qa-pump'),'third party mark_read does not alter seller state');

select set_config('request.jwt.claim.sub','a0000000-0000-4000-8000-000000000001',true);
set local role authenticated;
select tbb08_assert.ok((select count(*) from public.messages)=1,'seller can read own inquiry');
select public.mark_read(current_setting('tbb08.conversation_id')::uuid);
select tbb08_assert.ok((select seller_read_at>'epoch'::timestamptz from public.conversations where item_key='qa-pump'),'seller can mark own side read');
update public.sellers set data=jsonb_set(data,'{products}', '[{"id":"qa-pump","title":"Updated synthetic pump","price":25,"phone":"PUBLIC-QA","ph":1}]'),updated_at=now() where id='a0000000-0000-4000-8000-000000000001';
select tbb08_assert.ok((select data->'products'->0->>'phone' from public.seller_catalog where id='a0000000-0000-4000-8000-000000000001')='PUBLIC-QA' and (select data->'products'->0->>'title' from public.seller_catalog where id='a0000000-0000-4000-8000-000000000001')='Updated synthetic pump','seller edit sync and explicit public phone');
select public.save_push('https://fcm.googleapis.com/fcm/send/tbb-08-synthetic',repeat('A',87),repeat('B',22),'en');
select tbb08_assert.ok((select count(*) from public.push_subscriptions)=1,'owner can register an allowed synthetic endpoint');
reset role;
select set_config('request.jwt.claim.sub','b0000000-0000-4000-8000-000000000002',true);
set local role authenticated;
select tbb08_assert.ok(not exists(select 1 from public.push_subscriptions),'other account cannot read endpoint');
do $$ begin
 begin perform public.save_push('https://fcm.googleapis.com/fcm/send/tbb-08-synthetic',repeat('A',87),repeat('B',22),'en'); raise exception 'endpoint transfer unexpectedly permitted';
 exception when raise_exception then if sqlerrm <> 'push_endpoint_owned' then raise; end if; end;
 begin perform public.save_push('https://invalid.example/no-network',repeat('A',87),repeat('B',22),'en'); raise exception 'unsupported endpoint unexpectedly permitted';
 exception when raise_exception then if sqlerrm <> 'unsupported_push_endpoint' then raise; end if; end;
 begin perform public.claim_notify_test('b0000000-0000-4000-8000-000000000002'); raise exception 'notification claim unexpectedly permitted'; exception when insufficient_privilege then null; end;
 perform tbb08_assert.ok(true,'endpoint reassignment, unapproved host and direct rate-gate execution denied');
end $$;
insert into public.messages(conversation_id,sender_id,kind,body)
 select current_setting('tbb08.conversation_id')::uuid,'b0000000-0000-4000-8000-000000000002','text','Synthetic flood test' from generate_series(1,19);
do $$ begin
 begin insert into public.messages(conversation_id,sender_id,kind,body)
 values(current_setting('tbb08.conversation_id')::uuid,'b0000000-0000-4000-8000-000000000002','text','21st message');
 raise exception 'message rate limit not enforced'; exception when raise_exception then if sqlerrm <> 'rate_limited' then raise; end if; end;
 perform tbb08_assert.ok((select count(*) from public.messages where sender_id='b0000000-0000-4000-8000-000000000002')=20,'sequential 20 message per minute limit');
end $$;
reset role;

set local role service_role;
select tbb08_assert.ok(public.claim_notify_test('a0000000-0000-4000-8000-000000000001'),'service role initial notification test claim');
select tbb08_assert.ok(not public.claim_notify_test('a0000000-0000-4000-8000-000000000001'),'repeat notification test rate limited');
reset role;

select set_config('request.jwt.claim.sub','a0000000-0000-4000-8000-000000000001',true);
set local role authenticated;
select public.remove_push('https://fcm.googleapis.com/fcm/send/tbb-08-synthetic');
delete from public.sellers where id='a0000000-0000-4000-8000-000000000001';
select tbb08_assert.ok(not exists(select 1 from public.seller_catalog where id='a0000000-0000-4000-8000-000000000001'),'seller removal cascades to public catalog');
reset role;
select set_config('request.jwt.claim.sub','b0000000-0000-4000-8000-000000000002',true);
set local role authenticated;
select public.save_push('https://fcm.googleapis.com/fcm/send/tbb-08-synthetic',repeat('A',87),repeat('B',22),'es');
select tbb08_assert.ok((select count(*) from public.push_subscriptions)=1,'endpoint can be registered after previous owner explicitly removes it');
reset role;

select set_config('request.jwt.claim.sub','d0000000-0000-4000-8000-000000000004',true);
set local role authenticated;
select tbb08_assert.ok(public.is_admin() and (select count(*) from public.profiles_private)=2,'authorized admin can review profiles');
select tbb08_assert.ok(not exists(select 1 from public.messages),'admin is not a conversation participant and cannot see private messages');
reset role;
select tbb08_assert.ok(not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='sellers') and exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='seller_catalog'),'only sanitized catalog published for seller realtime');
rollback;
