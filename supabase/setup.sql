-- The BuoyBoat: database, security and photo storage for Supabase.
-- Run once in Supabase → SQL Editor.

-- Sellers: one row per account, holding that seller's profile and listings.
create table if not exists public.sellers (
  id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint sellers_data_size check (pg_column_size(data) < 400000)
);
alter table public.sellers enable row level security;

-- Admins: accounts allowed to remove any listing. No client access.
create table if not exists public.admins (id uuid primary key references auth.users (id) on delete cascade);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where id = auth.uid())
$$;

drop policy if exists "sellers public read" on public.sellers;
create policy "sellers public read" on public.sellers for select using (true);

drop policy if exists "sellers own insert" on public.sellers;
create policy "sellers own insert" on public.sellers for insert to authenticated
  with check (auth.uid() = id);

drop policy if exists "sellers own or admin update" on public.sellers;
create policy "sellers own or admin update" on public.sellers for update to authenticated
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

drop policy if exists "sellers own or admin delete" on public.sellers;
create policy "sellers own or admin delete" on public.sellers for delete to authenticated
  using (auth.uid() = id or public.is_admin());

-- Live updates so new listings appear for every visitor.
do $$ begin
  alter publication supabase_realtime add table public.sellers;
exception when duplicate_object then null; end $$;

-- Photos: public to view, 5 MB JPEG max, only signed-in users can upload.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 5242880, array['image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg'];

drop policy if exists "photos signed-in upload" on storage.objects;
create policy "photos signed-in upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos');

drop policy if exists "photos owner delete" on storage.objects;
create policy "photos owner delete" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and owner_id = auth.uid()::text);

-- Table access for the browser (row security above still decides which rows).
grant usage on schema public to anon, authenticated;
grant select on public.sellers to anon, authenticated;
grant insert, update, delete on public.sellers to authenticated;
grant execute on function public.is_admin() to authenticated;

-- Make an account admin (run after that account has signed up on the site):
-- insert into public.admins (id) select id from auth.users where email = 'islandyacht@hotmail.com' on conflict do nothing;
