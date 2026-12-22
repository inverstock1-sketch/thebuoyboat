-- TBB-08: minimal Supabase-compatible SQL fixtures, NOT the full Supabase stack.
-- Only run in a newly initialized, disposable PostgreSQL cluster.
-- The runner verifies cluster data_directory before executing this file.
create schema tbb_lab_guard;
create table tbb_lab_guard.marker (scope text not null check(scope = 'TBB08_DISPOSABLE'));
insert into tbb_lab_guard.marker values ('TBB08_DISPOSABLE');
revoke all on schema tbb_lab_guard from public;
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create schema auth;
create table auth.users (
 id uuid primary key, aud text, role text, email text, created_at timestamptz, updated_at timestamptz
);
create function auth.uid() returns uuid language sql stable set search_path='' as $$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
grant usage on schema auth to anon,authenticated,service_role;
grant execute on function auth.uid() to anon,authenticated,service_role;
create schema storage;
create table storage.buckets (
 id text primary key,name text not null,public boolean,file_size_limit bigint,allowed_mime_types text[]
);
create table storage.objects (
 id uuid primary key default gen_random_uuid(), bucket_id text references storage.buckets(id), owner_id text, name text
);
alter table storage.objects enable row level security;
grant usage on schema storage to authenticated;
grant insert,delete,select on storage.objects to authenticated;
create publication supabase_realtime;
