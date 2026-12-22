-- TBB-18: staged photo retirement, disposable laboratory only.
-- Never delete Storage rows with SQL. The authenticated owner removes bytes
-- through the Storage API after a durable, reference-checked retirement.
begin;
-- Existing listing rows are preserved; block concurrent seller writes during setup.
lock table public.sellers in share row exclusive mode;

create or replace function tbb_private.photo_names(doc jsonb)
returns text[] language sql immutable set search_path='' as $$
 with items as (
  select item from unnest(array['boats','products','rentals','biz','ads']) as k(kind)
  cross join lateral jsonb_array_elements(case when jsonb_typeof(doc->k.kind)='array' then doc->k.kind else '[]'::jsonb end) as j(item)
 ), keys as (
  select item->>'photo' as key from items
  union all
  select f->>'a' from items
  cross join lateral jsonb_array_elements(case when jsonb_typeof(item->'photos')='array' then item->'photos' else '[]'::jsonb end) as p(f)
 )
 select coalesce(array_agg(distinct key||'.jpg' order by key||'.jpg'),array[]::text[])
 from keys where key ~ '^[0-9a-f]{32}$'
$$;
revoke all on function tbb_private.photo_names(jsonb) from public,anon,authenticated;
-- Safe immutable extractor also used by the expression index for writes.
grant execute on function tbb_private.photo_names(jsonb) to authenticated;
create index if not exists tbb_sellers_photo_names_idx on public.sellers using gin(tbb_private.photo_names(data));

-- No personal data beyond the existing object owner identifier. A tombstone
-- deliberately survives completed removal to prevent reusing the public URL.
create table if not exists tbb_private.retired_photos (
 name text primary key check(name ~ '^[0-9a-f]{32}\.jpg$'),
 owner_id text not null,
 retired_at timestamptz not null default clock_timestamp()
);
alter table tbb_private.retired_photos enable row level security;
revoke all on table tbb_private.retired_photos from public,anon,authenticated;

create or replace function tbb_private.photo_lock(names text[])
returns void language plpgsql volatile security definer set search_path='' as $$
declare lock_id bigint;
begin
 -- At the normal PostgREST isolation level, subsequent volatile queries get
 -- fresh snapshots after locks. Reject stronger snapshot isolation rather than
 -- risk checking an obsolete reference snapshot.
 if current_setting('transaction_isolation') <> 'read committed' then
  raise exception 'photo_retirement_requires_read_committed';
 end if;
 for lock_id in select distinct hashtextextended('tbb18_photo:'||n,0) from unnest(names) n order by 1 loop
  perform pg_advisory_xact_lock(lock_id);
 end loop;
end $$;

create or replace function tbb_private.photo_is_referenced(key text)
returns boolean language sql volatile security definer set search_path='' as $$
 select exists(select 1 from public.sellers s where tbb_private.photo_names(s.data) @> array[key])
$$;

create or replace function tbb_private.guard_seller_photos()
returns trigger language plpgsql volatile security definer set search_path='' as $$
declare old_names text[]:=array[]::text[]; new_names text[]:=array[]::text[]; key text;
begin
 if tg_op<>'INSERT' then old_names:=tbb_private.photo_names(old.data); end if;
 if tg_op<>'DELETE' then new_names:=tbb_private.photo_names(new.data); end if;
 if old_names is distinct from new_names then
  perform tbb_private.photo_lock(array(select n from (select unnest(old_names) except select unnest(new_names)) a(n)
      union select n from (select unnest(new_names) except select unnest(old_names)) b(n)));
  -- Only newly introduced keys are ownership-validated. Existing legacy keys
  -- are preserved; admins may remove listings without claiming ownership.
  for key in select unnest(new_names) except select unnest(old_names) loop
   if exists(select 1 from tbb_private.retired_photos r where r.name=key) then
    raise exception 'photo_retired';
   end if;
   if not exists(select 1 from storage.objects o where o.bucket_id='photos' and o.name=key and o.owner_id=new.id::text) then
    raise exception 'photo_not_owned';
   end if;
  end loop;
 end if;
 if tg_op='DELETE' then return old; end if;
 return new;
end $$;

create or replace function tbb_private.retire_seller_photos()
returns trigger language plpgsql volatile security definer set search_path='' as $$
declare new_names text[]:=array[]::text[]; key text;
begin
 if tg_op='UPDATE' then new_names:=tbb_private.photo_names(new.data); end if;
 -- The BEFORE trigger acquired the same per-key transaction locks. Recheck
 -- across every seller (including unchanged legacy/shared references) after
 -- the row is saved. No physical delete happens in this transaction.
 for key in select unnest(tbb_private.photo_names(old.data)) except select unnest(new_names) loop
  if not tbb_private.photo_is_referenced(key) then
   insert into tbb_private.retired_photos(name,owner_id)
   select o.name,o.owner_id from storage.objects o
   where o.bucket_id='photos' and o.name=key and o.owner_id is not null
   on conflict(name) do nothing;
  end if;
 end loop;
 if tg_op='DELETE' then return old; end if;
 return new;
end $$;
drop trigger if exists tbb18_guard_photos on public.sellers;
create trigger tbb18_guard_photos before insert or update or delete on public.sellers
 for each row execute function tbb_private.guard_seller_photos();
drop trigger if exists tbb18_retire_photos on public.sellers;
create trigger tbb18_retire_photos after update or delete on public.sellers
 for each row execute function tbb_private.retire_seller_photos();

-- Explicitly retire unlinked uploads, e.g. a cancelled listing. Bounded to
-- 20 exact keys, no arbitrary storage paths and no other account's objects.
create or replace function public.tbb_retire_unattached_photos(keys text[])
returns text[] language plpgsql volatile security definer set search_path='' as $$
declare key text; result text[]:=array[]::text[]; uid text:=auth.uid()::text;
begin
 if uid is null then raise exception 'not_authenticated'; end if;
 if keys is null or cardinality(keys)>20 or exists(select 1 from unnest(keys) k where k is null or k !~ '^[0-9a-f]{32}\.jpg$') then
  raise exception 'invalid_photo_keys';
 end if;
 perform tbb_private.photo_lock(keys);
 for key in select distinct k from unnest(keys) k order by k loop
  if not tbb_private.photo_is_referenced(key) then
   insert into tbb_private.retired_photos(name,owner_id)
   select o.name,o.owner_id from storage.objects o
   where o.bucket_id='photos' and o.name=key and o.owner_id=uid
   on conflict(name) do nothing;
   if exists(select 1 from tbb_private.retired_photos r where r.name=key and r.owner_id=uid) then
    result:=array_append(result,key);
   end if;
  end if;
 end loop;
 return result;
end $$;
create or replace function public.tbb_pending_photo_retirements()
returns text[] language sql stable security definer set search_path='' as $$
 select coalesce(array_agg(q.name order by q.name),array[]::text[]) from (
  select r.name from tbb_private.retired_photos r
  join storage.objects o on o.bucket_id='photos' and o.name=r.name and o.owner_id=r.owner_id
  where r.owner_id=auth.uid()::text
  order by r.retired_at,r.name limit 50
 ) q
$$;
revoke all on function public.tbb_retire_unattached_photos(text[]),public.tbb_pending_photo_retirements() from public,anon,authenticated;
grant execute on function public.tbb_retire_unattached_photos(text[]),public.tbb_pending_photo_retirements() to authenticated;

-- Restrictive policies constrain existing permissive policies, including any
-- later permissive rule. Other buckets remain unaffected.
create or replace function tbb_private.retirement_delete_allowed(key text,owner text)
returns boolean language sql stable security definer set search_path='' as $$
 select owner=auth.uid()::text and exists(select 1 from tbb_private.retired_photos r where r.name=key and r.owner_id=owner)
$$;
create or replace function tbb_private.retirement_upload_allowed(key text,owner text)
returns boolean language sql stable security definer set search_path='' as $$
 select owner=auth.uid()::text and key ~ '^[0-9a-f]{32}\.jpg$'
 and not exists(select 1 from tbb_private.retired_photos r where r.name=key)
$$;
-- Prevent direct access to all internal helpers. Only the two policy predicates
-- need EXECUTE in authenticated policy evaluation (schema remains private).
revoke all on function tbb_private.photo_lock(text[]),tbb_private.photo_is_referenced(text),tbb_private.guard_seller_photos(),tbb_private.retire_seller_photos(),tbb_private.retirement_delete_allowed(text,text),tbb_private.retirement_upload_allowed(text,text) from public,anon,authenticated;
grant execute on function tbb_private.retirement_delete_allowed(text,text),tbb_private.retirement_upload_allowed(text,text) to authenticated;
drop policy if exists "TBB18 retired photo delete only" on storage.objects;
create policy "TBB18 retired photo delete only" on storage.objects as restrictive for delete to authenticated
 using(bucket_id<>'photos' or tbb_private.retirement_delete_allowed(name,owner_id));
drop policy if exists "TBB18 new photo key only" on storage.objects;
create policy "TBB18 new photo key only" on storage.objects as restrictive for insert to authenticated
 with check(bucket_id<>'photos' or tbb_private.retirement_upload_allowed(name,owner_id));
drop policy if exists "TBB18 photos immutable" on storage.objects;
create policy "TBB18 photos immutable" on storage.objects as restrictive for update to authenticated
 using(bucket_id<>'photos') with check(bucket_id<>'photos');
-- Public GET still works for active images. No data deletion or external request.
notify pgrst,'reload schema';
commit;
