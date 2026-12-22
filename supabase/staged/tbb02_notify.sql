-- TBB-02 / notifications: run in TEST DATABASE ONLY before testing the candidate function.
begin;
create or replace function tbb_private.push_endpoint_allowed(endpoint text)
returns boolean language sql immutable set search_path = '' as $$
  -- Same conservative HTTPS host allowlist as the Edge Function. No port, userinfo, fragment or whitespace.
  select coalesce(char_length(endpoint) between 20 and 1000
    and endpoint ~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)/[^[:space:]#]+$'
    and position(chr(92) in endpoint)=0, false)
$$;
revoke all on function tbb_private.push_endpoint_allowed(text) from public, anon, authenticated;
create table if not exists public.notify_test_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  last_at timestamptz not null
);
alter table public.notify_test_limits enable row level security;
revoke all on table public.notify_test_limits from public, anon, authenticated;
grant select, insert, update on public.notify_test_limits to service_role;
create or replace function public.claim_notify_test(p_user uuid)
returns boolean language sql security invoker set search_path = '' as $$
  with claimed as (
    insert into public.notify_test_limits (user_id,last_at) values(p_user,now())
    on conflict(user_id) do update set last_at=excluded.last_at
      where public.notify_test_limits.last_at <= now() - interval '1 minute'
    returning user_id
  ) select exists(select 1 from claimed)
$$;
revoke all on function public.claim_notify_test(uuid) from public, anon, authenticated;
grant execute on function public.claim_notify_test(uuid) to service_role;

-- Existing push rows are not deleted. Unsupported endpoints will not be contacted.
create or replace function public.save_push(p_endpoint text, p_p256dh text, p_auth text, p_lang text)
returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_signed_in'; end if;
  if not tbb_private.push_endpoint_allowed(p_endpoint) then raise exception 'unsupported_push_endpoint'; end if;
  if p_p256dh is null or p_p256dh !~ '^[A-Za-z0-9_-]{87}$'
    or p_auth is null or p_auth !~ '^[A-Za-z0-9_-]{22}$' then raise exception 'invalid_push_keys'; end if;
  -- Serialize device registrations per user. An endpoint cannot move silently to another account.
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  if exists(select 1 from public.push_subscriptions where endpoint=p_endpoint and user_id<>uid) then
    raise exception 'push_endpoint_owned';
  end if;
  if not exists(select 1 from public.push_subscriptions where endpoint=p_endpoint and user_id=uid)
    and (select count(*) from public.push_subscriptions where user_id=uid)>=10 then
    delete from public.push_subscriptions where endpoint=(
      select endpoint from public.push_subscriptions where user_id=uid order by created_at limit 1);
  end if;
  insert into public.push_subscriptions(endpoint,user_id,p256dh,auth,lang)
    values(p_endpoint,uid,p_p256dh,p_auth,case when p_lang='en' then 'en' else 'es' end)
    on conflict(endpoint) do update set p256dh=excluded.p256dh,auth=excluded.auth,lang=excluded.lang,created_at=now()
      where public.push_subscriptions.user_id=uid;
  if not found then raise exception 'push_endpoint_owned'; end if;
end $$;
revoke all on function public.save_push(text,text,text,text) from public, anon;
grant execute on function public.save_push(text,text,text,text) to authenticated;
commit;
