-- The BuoyBoat: phone notifications (web push) and email notices for new private messages.
-- Run once in Supabase → SQL Editor (after messages.sql). Safe to run again.

-- One row per phone or computer that turned notifications on.
create table if not exists public.push_subscriptions (
  endpoint text primary key check (char_length(endpoint) between 20 and 1000 and endpoint like 'https://%'),
  user_id uuid not null references auth.users (id) on delete cascade,
  p256dh text not null check (char_length(p256dh) between 40 and 200),
  auth text not null check (char_length(auth) between 10 and 100),
  lang text not null default 'es' check (lang in ('es', 'en')),
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
create index if not exists push_subscriptions_user_idx on public.push_subscriptions (user_id);

-- Each person's notification choices.
create table if not exists public.notify_prefs (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email_on boolean not null default true,
  lang text not null default 'es' check (lang in ('es', 'en')),
  updated_at timestamptz not null default now()
);
alter table public.notify_prefs enable row level security;

-- When we last emailed someone about a conversation (max one email every 30 minutes per conversation).
create table if not exists public.notify_email_log (
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  sent_at timestamptz not null default now(),
  primary key (conversation_id, user_id)
);
alter table public.notify_email_log enable row level security;

-- The site's push keys. Created automatically by the "notify" function. Nobody can read this from the browser.
create table if not exists public.push_config (
  id int primary key default 1 check (id = 1),
  public_key text not null,
  private_jwk jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.push_config enable row level security;

-- So each message is only announced once.
alter table public.messages add column if not exists notified_at timestamptz;

-- People can only see and change their own settings.
drop policy if exists "push own read" on public.push_subscriptions;
create policy "push own read" on public.push_subscriptions for select to authenticated using (auth.uid() = user_id);
drop policy if exists "prefs own read" on public.notify_prefs;
create policy "prefs own read" on public.notify_prefs for select to authenticated using (auth.uid() = user_id);

-- Save this device for the signed-in person. If someone else used this device before, it moves to the new person.
create or replace function public.save_push(p_endpoint text, p_p256dh text, p_auth text, p_lang text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if (select count(*) from public.push_subscriptions where user_id = auth.uid()) >= 10 then
    delete from public.push_subscriptions where endpoint = (
      select endpoint from public.push_subscriptions where user_id = auth.uid() order by created_at limit 1);
  end if;
  insert into public.push_subscriptions (endpoint, user_id, p256dh, auth, lang)
  values (p_endpoint, auth.uid(), p_p256dh, p_auth, case when p_lang = 'en' then 'en' else 'es' end)
  on conflict (endpoint) do update set user_id = excluded.user_id, p256dh = excluded.p256dh,
    auth = excluded.auth, lang = excluded.lang, created_at = now();
end $$;

-- Turn notifications off on this device (also used when signing out).
create or replace function public.remove_push(p_endpoint text) returns void
language sql security definer set search_path = public as $$
  delete from public.push_subscriptions where endpoint = p_endpoint and user_id = auth.uid()
$$;

create or replace function public.save_notify_prefs(p_email_on boolean, p_lang text) returns void
language sql security definer set search_path = public as $$
  insert into public.notify_prefs (user_id, email_on, lang, updated_at)
  select auth.uid(), coalesce(p_email_on, true), case when p_lang = 'en' then 'en' else 'es' end, now()
  where auth.uid() is not null
  on conflict (user_id) do update set email_on = coalesce(p_email_on, public.notify_prefs.email_on),
    lang = excluded.lang, updated_at = now()
$$;

revoke all on public.push_subscriptions, public.notify_prefs, public.notify_email_log, public.push_config from anon, authenticated;
grant select on public.push_subscriptions, public.notify_prefs to authenticated;
revoke all on function public.save_push(text, text, text, text), public.remove_push(text), public.save_notify_prefs(boolean, text) from public, anon;
grant execute on function public.save_push(text, text, text, text), public.remove_push(text), public.save_notify_prefs(boolean, text) to authenticated;
