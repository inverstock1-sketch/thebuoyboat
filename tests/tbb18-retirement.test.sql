-- Synthetic PostgreSQL fixture only. No real Storage bytes; actual API tests separate.
begin;
do $$ begin
 if to_regclass('tbb_lab_guard.marker') is null then raise exception 'TBB18_DISPOSABLE_CLUSTER_REQUIRED'; end if;
 if not exists(select 1 from tbb_lab_guard.marker where scope='TBB08_DISPOSABLE') then raise exception 'TBB18_DISPOSABLE_CLUSTER_REQUIRED'; end if;
end $$;
create schema tbb18_assert;
create function tbb18_assert.ok(actual boolean,label text) returns void language plpgsql as $$
begin
 if actual is distinct from true then raise exception 'TBB18_FAIL: %',label; end if;
 raise notice 'TBB18_PASS: %',label;
end $$;
grant usage on schema tbb18_assert to anon,authenticated;
grant execute on function tbb18_assert.ok(boolean,text) to anon,authenticated;
select tbb18_assert.ok(tbb_private.photo_names('{"boats":[{"photo":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","photos":[{"a":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"},{"a":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"},{"a":"../x"}]}],"products":[{"photos":{"a":"bad"}}]}')=array['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg','bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.jpg'],'reference extractor handles legacy, duplicates and malformed paths');
select tbb18_assert.ok(not has_schema_privilege('authenticated','tbb_private','USAGE') and not has_table_privilege('authenticated','tbb_private.retired_photos','SELECT,INSERT,UPDATE,DELETE') and not has_function_privilege('anon','public.tbb_pending_photo_retirements()','EXECUTE') and not has_function_privilege('anon','public.tbb_retire_unattached_photos(text[])','EXECUTE'),'ledger inaccessible and RPC unavailable anonymously');
insert into auth.users(id,aud,role,email) values
 ('18000000-0000-4000-8000-000000000001','authenticated','authenticated','qa18-a@example.invalid'),
 ('18000000-0000-4000-8000-000000000002','authenticated','authenticated','qa18-b@example.invalid');
select set_config('request.jwt.claim.sub','18000000-0000-4000-8000-000000000001',true);
set local role authenticated;
insert into storage.objects(bucket_id,owner_id,name) values
 ('photos','18000000-0000-4000-8000-000000000001','aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg'),
 ('photos','18000000-0000-4000-8000-000000000001','bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.jpg'),
 ('photos','18000000-0000-4000-8000-000000000001','cccccccccccccccccccccccccccccccc.jpg');
insert into public.sellers(id,data) values ('18000000-0000-4000-8000-000000000001','{"products":[{"id":"p1","photos":[{"a":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"},{"a":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}]},{"id":"p2","photo":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}]}');
select tbb18_assert.ok(cardinality(public.tbb_pending_photo_retirements())=0 and (select count(*) from storage.objects)=3,'owned uploads and active multi-listing references accepted');
do $$ declare n bigint; begin
 delete from storage.objects where name='aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg'; get diagnostics n=row_count;
 perform tbb18_assert.ok(n=0 and cardinality(public.tbb_retire_unattached_photos(array['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg']))=0,'active image protected from direct delete and manual retirement');
end $$;
reset role;
select set_config('request.jwt.claim.sub','18000000-0000-4000-8000-000000000002',true);
set local role authenticated;
do $$ begin
 begin
  insert into public.sellers(id,data) values ('18000000-0000-4000-8000-000000000002','{"boats":[{"photo":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}]}');
  raise exception 'foreign_reference_allowed';
 exception when raise_exception then if sqlerrm<>'photo_not_owned' then raise; end if; end;
 perform tbb18_assert.ok(cardinality(public.tbb_retire_unattached_photos(array['cccccccccccccccccccccccccccccccc.jpg']))=0 and cardinality(public.tbb_pending_photo_retirements())=0,'outsider cannot attach another owner photo or retire unattached key');
end $$;
reset role;
-- Reproduce pre-migration legacy sharing only in the guarded synthetic fixture.
alter table public.sellers disable trigger tbb18_guard_photos;
insert into public.sellers(id,data) values ('18000000-0000-4000-8000-000000000002','{"boats":[{"photo":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}]}');
alter table public.sellers enable trigger tbb18_guard_photos;
select set_config('request.jwt.claim.sub','18000000-0000-4000-8000-000000000001',true);
set local role authenticated;
update public.sellers set data='{"products":[{"id":"p2","photo":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}]}' where id=auth.uid();
select tbb18_assert.ok(cardinality(public.tbb_pending_photo_retirements())=0,'removing a listing preserves keys still referenced in same seller or legacy other seller');
update public.sellers set data='{"products":[]}' where id=auth.uid();
select tbb18_assert.ok(public.tbb_pending_photo_retirements()=array['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg'],'last reference removal durably queues only unreferenced image');
do $$ begin
 begin
  update public.sellers set data='{"products":[{"photo":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}]}' where id=auth.uid();
  raise exception 'reuse_allowed';
 exception when raise_exception then if sqlerrm<>'photo_retired' then raise; end if; end;
 perform tbb18_assert.ok(true,'queued key cannot be referenced again before physical deletion');
end $$;
reset role;
select set_config('request.jwt.claim.sub','18000000-0000-4000-8000-000000000002',true);
set local role authenticated;
do $$ declare n bigint; begin
 delete from storage.objects where name='aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg';get diagnostics n=row_count;
 perform tbb18_assert.ok(n=0 and cardinality(public.tbb_pending_photo_retirements())=0,'outsider cannot see retirement queue or delete retired photo');
end $$;
delete from public.sellers where id=auth.uid();
reset role;
select set_config('request.jwt.claim.sub','18000000-0000-4000-8000-000000000001',true);
set local role authenticated;
select tbb18_assert.ok(public.tbb_pending_photo_retirements()=array['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg','bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.jpg'],'last legacy reference removal queues real object owner not listing owner');
do $$ declare n bigint; begin
 delete from storage.objects where name='aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg';get diagnostics n=row_count;
 perform tbb18_assert.ok(n=1 and public.tbb_pending_photo_retirements()=array['bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.jpg'],'owner may remove retired metadata and pending list updates');
 begin
  insert into storage.objects(bucket_id,name,owner_id) values ('photos','aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.jpg',auth.uid()::text);
  raise exception 'retired_upload_allowed';
 exception when insufficient_privilege then null; end;
 perform tbb18_assert.ok(true,'retired public key cannot be uploaded again');
end $$;
select tbb18_assert.ok(public.tbb_retire_unattached_photos(array['cccccccccccccccccccccccccccccccc.jpg'])=array['cccccccccccccccccccccccccccccccc.jpg'],'owner may explicitly retire unattached own upload');
do $$ begin
 begin
  perform public.tbb_retire_unattached_photos(array['../unsafe.jpg']);
  raise exception 'bad_key_accepted';
 exception when raise_exception then if sqlerrm<>'invalid_photo_keys' then raise; end if; end;
 perform tbb18_assert.ok(true,'invalid paths rejected before any retirement');
end $$;
reset role;
select tbb18_assert.ok((select count(*) from tbb_private.retired_photos)=3,'durable tombstones survive individual metadata deletion without touching other objects');
rollback;
