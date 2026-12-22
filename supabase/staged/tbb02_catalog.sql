-- TBB-02 / STEP A: additive catalog projection. TEST DATABASE ONLY until accepted.
-- Run after setup.sql, messages.sql, notifications.sql. No private source data is changed.
begin;
create schema if not exists tbb_private;
revoke all on schema tbb_private from public, anon, authenticated;

-- Copy only named scalar fields. Never return arbitrary JSON objects from public input.
create or replace function tbb_private.scalars(source jsonb, names text[])
returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_object_agg(key,value), '{}'::jsonb)
  from jsonb_each(case when jsonb_typeof(source) = 'object' then source else '{}'::jsonb end)
  where key = any(names) and jsonb_typeof(value) in ('string','number','boolean')
$$;
create or replace function tbb_private.text_array(source jsonb, allowed text[])
returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_agg(value order by ord), '[]'::jsonb)
  from jsonb_array_elements(case when jsonb_typeof(source)='array' then source else '[]'::jsonb end)
       with ordinality as e(value,ord)
  where jsonb_typeof(value)='string' and (value #>> '{}') = any(allowed)
$$;
create or replace function tbb_private.photos(source jsonb)
returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_agg(photo order by ord), '[]'::jsonb)
  from (
    select case
      when jsonb_typeof(value->'a')='string' and value->>'a' ~ '^[0-9a-f]{32}$' then jsonb_build_object('a',value->'a')
      when jsonb_typeof(value->'d')='string' and value->>'d' ~ '^[A-Za-z0-9_-]{1,60}$' then jsonb_build_object('d',value->'d')
      else null end as photo, ord
    from jsonb_array_elements(case when jsonb_typeof(source)='array' then source else '[]'::jsonb end)
         with ordinality as e(value,ord)
    where ord <= 10
  ) p where photo is not null
$$;

create or replace function tbb_private.listing(source jsonb, kind text)
returns jsonb language plpgsql immutable set search_path = '' as $$
declare
  result jsonb;
  spec_keys text[] := array['make','model','fuel','engHp','gen','genHrs','beam','draft','hullM','cabins','heads','berths','fuelCap','waterCap','cruise','maxSpd','tender','more'];
  product_keys text[] := array['afkind','amps','charts','chem','color','cool','ctrl','ctype','cyl','eqtype','etype','fits','ftype','fuel','hours','hp','incl','kind','micron','net','oem','phase','power','ptype','screen','serial','shaft','size','start','stroke','volt','watts','year'];
  other_keys text[];
begin
  if jsonb_typeof(source) is distinct from 'object' then return null; end if;
  case kind
    when 'boats' then
      result := tbb_private.scalars(source,array['id','title','type','city','price','year','len','eng','desc','hrs','photo','at'])
        || jsonb_build_object('specs',tbb_private.scalars(source->'specs',spec_keys)
          || jsonb_build_object('elec',tbb_private.text_array(source->'specs'->'elec',array['gps','radar','auto','vhf','sonar','ais','thermal','sat','wifi']),
            'equip',tbb_private.text_array(source->'specs'->'equip',array['ac','water','bow','stern','stab','inv','solar','hyd','davit','uwl','outr','tower','live','ice','wash','wind'])));
    when 'products' then
      select array_agg(k||'_o') into other_keys from unnest(product_keys) k;
      result := tbb_private.scalars(source,array['id','title','cat','cond','price','city','ship','deliv','brand','part','qty','neg','desc','photo','at'])
        || jsonb_build_object('ps',tbb_private.scalars(source->'ps',product_keys||other_keys));
    when 'rentals' then
      result := tbb_private.scalars(source,array['id','title','type','cap','from','dest','dur','hours','price','mode','desc','at'])
        || jsonb_build_object('incl',tbb_private.text_array(source->'incl',array['capitan','combustible','chalecos','cava','bebidas','comida','snorkel','toldo','musica','pesca']));
    when 'biz' then result := tbb_private.scalars(source,array['id','title','cat','city','addr','tag','hours','web','desc','at']);
    when 'ads' then
      -- Legacy advertising form explicitly requests a PUBLIC contact number.
      return tbb_private.scalars(source,array['id','n','c','m','p','at']);
    else return null;
  end case;
  if jsonb_typeof(source->'photo') is distinct from 'string' or coalesce(source->>'photo','') !~ '^[0-9a-f]{32}$' then result := result - 'photo'; end if;
  result := result || jsonb_build_object('photos',tbb_private.photos(source->'photos'));
  -- Only an explicit opt-in marker may expose a listing phone, never an account phone.
  if source->'ph' in ('1'::jsonb,'true'::jsonb,'"1"'::jsonb) and jsonb_typeof(source->'phone')='string' then
    result := result || jsonb_build_object('ph',1,'phone',left(source->>'phone',30));
  end if;
  return result;
end $$;

create or replace function tbb_private.catalog_array(source jsonb, kind text)
returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_agg(projected order by ord),'[]'::jsonb)
  from (
    select tbb_private.listing(value,kind) as projected,ord
    from jsonb_array_elements(case when jsonb_typeof(source)='array' then source else '[]'::jsonb end)
         with ordinality as e(value,ord)
    where ord <= case kind when 'boats' then 200 when 'products' then 500 when 'rentals' then 100 else 20 end
  ) p where projected is not null
$$;
create or replace function tbb_private.project_catalog(source jsonb)
returns jsonb language sql immutable set search_path = '' as $$
  select (case when jsonb_typeof(source->'name')='string' then jsonb_build_object('name',left(source->>'name',60)) else '{}'::jsonb end)
    || jsonb_build_object('boats',tbb_private.catalog_array(source->'boats','boats'),
         'products',tbb_private.catalog_array(source->'products','products'),
         'rentals',tbb_private.catalog_array(source->'rentals','rentals'),
         'biz',tbb_private.catalog_array(source->'biz','biz'),
         'ads',tbb_private.catalog_array(source->'ads','ads'))
$$;

-- Physical projection keeps realtime compatible without granting access to raw seller rows.
lock table public.sellers in share row exclusive mode;
create table if not exists public.seller_catalog (
  id uuid primary key references public.sellers(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null
);
alter table public.seller_catalog enable row level security;
revoke all on table public.seller_catalog from public, anon, authenticated;
grant select on table public.seller_catalog to anon, authenticated;
drop policy if exists "catalog public read" on public.seller_catalog;
create policy "catalog public read" on public.seller_catalog for select to anon, authenticated using (true);
create or replace function tbb_private.sync_seller_catalog()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.seller_catalog(id,data,updated_at)
    values(new.id,tbb_private.project_catalog(new.data),new.updated_at)
    on conflict(id) do update set data=excluded.data,updated_at=excluded.updated_at;
  return new;
end $$;
revoke all on all functions in schema tbb_private from public, anon, authenticated;
drop trigger if exists tbb_sync_catalog on public.sellers;
create trigger tbb_sync_catalog after insert or update on public.sellers
  for each row execute function tbb_private.sync_seller_catalog();
insert into public.seller_catalog(id,data,updated_at)
  select id,tbb_private.project_catalog(data),updated_at from public.sellers
  on conflict(id) do update set data=excluded.data,updated_at=excluded.updated_at;
do $$ begin
  alter publication supabase_realtime add table public.seller_catalog;
exception when duplicate_object then null; end $$;
commit;
