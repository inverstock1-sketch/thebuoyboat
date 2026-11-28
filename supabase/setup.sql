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

-- Registration (private). Buyers: full name + phone. Sellers also: address, city, country, date of birth (18+).
-- Only the account owner and admins can read it. It is never shown publicly.
create table if not exists public.profiles_private (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 3 and 120),
  birth_date date check (birth_date >= date '1900-01-01' and birth_date <= (current_date - interval '18 years')::date),
  phone text not null check (char_length(phone) between 7 and 30),
  address text check (char_length(address) between 5 and 200),
  city text check (char_length(city) between 2 and 80),
  state text not null default '' check (char_length(state) <= 80),
  postal_code text not null default '' check (char_length(postal_code) <= 20),
  country text check (char_length(country) between 2 and 60),
  updated_at timestamptz not null default now()
);
alter table public.profiles_private enable row level security;
-- Buyers only give name + phone, so seller fields are optional (safe to re-run).
alter table public.profiles_private
  alter column birth_date drop not null, alter column address drop not null,
  alter column city drop not null, alter column country drop not null;

drop policy if exists "private own or admin read" on public.profiles_private;
create policy "private own or admin read" on public.profiles_private for select to authenticated
  using (auth.uid() = id or public.is_admin());

drop policy if exists "private own insert" on public.profiles_private;
create policy "private own insert" on public.profiles_private for insert to authenticated
  with check (auth.uid() = id);

drop policy if exists "private own update" on public.profiles_private;
create policy "private own update" on public.profiles_private for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

revoke all on public.profiles_private from anon;
grant select, insert, update on public.profiles_private to authenticated;

-- Admin: see every registered user with their email
-- select p.*, u.email from public.profiles_private p join auth.users u on u.id = p.id order by p.updated_at desc;
