-- The BuoyBoat: private messages between buyers and sellers + phone privacy.
-- Run once in Supabase → SQL Editor (after setup.sql). Safe to run again.

-- One conversation per buyer, seller and listing.
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  item_key text not null check (char_length(item_key) between 3 and 80),
  item_title text not null default '' check (char_length(item_title) <= 120),
  buyer_id uuid not null references auth.users (id) on delete cascade,
  seller_id uuid not null references auth.users (id) on delete cascade,
  buyer_name text not null default '' check (char_length(buyer_name) <= 60),
  seller_name text not null default '' check (char_length(seller_name) <= 60),
  created_at timestamptz not null default now(),
  last_at timestamptz not null default now(),
  last_body text not null default '',
  last_sender uuid,
  buyer_read_at timestamptz not null default now(),
  seller_read_at timestamptz not null default 'epoch',
  constraint conversations_not_self check (buyer_id <> seller_id),
  constraint conversations_unique unique (buyer_id, seller_id, item_key)
);
alter table public.conversations enable row level security;
create index if not exists conversations_seller_idx on public.conversations (seller_id, last_at desc);
create index if not exists conversations_buyer_idx on public.conversations (buyer_id, last_at desc);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null references auth.users (id) on delete cascade,
  kind text not null default 'text' check (kind in ('text', 'phone', 'offer')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
alter table public.messages enable row level security;
create index if not exists messages_conv_idx on public.messages (conversation_id, id);

create or replace function public.in_conversation(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.conversations c
                 where c.id = cid and auth.uid() in (c.buyer_id, c.seller_id))
$$;

-- Only the two people in a conversation can see it. Nobody else, not even other users.
drop policy if exists "conv participants read" on public.conversations;
create policy "conv participants read" on public.conversations for select to authenticated
  using (auth.uid() in (buyer_id, seller_id));

-- A signed-in buyer starts a conversation with a seller who has listings.
drop policy if exists "conv buyer insert" on public.conversations;
create policy "conv buyer insert" on public.conversations for insert to authenticated
  with check (auth.uid() = buyer_id and seller_id <> buyer_id
              and exists (select 1 from public.sellers s where s.id = seller_id));

drop policy if exists "msg participants read" on public.messages;
create policy "msg participants read" on public.messages for select to authenticated
  using (public.in_conversation(conversation_id));

drop policy if exists "msg participants send" on public.messages;
create policy "msg participants send" on public.messages for insert to authenticated
  with check (auth.uid() = sender_id and public.in_conversation(conversation_id));

-- Keep the inbox summary up to date and limit spam (max 20 messages per minute per person).
create or replace function public.on_message() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.messages
      where sender_id = new.sender_id and created_at > now() - interval '1 minute') > 20 then
    raise exception 'rate_limited';
  end if;
  update public.conversations c set last_at = new.created_at, last_body = left(new.body, 140), last_sender = new.sender_id,
    buyer_read_at = case when new.sender_id = c.buyer_id then new.created_at else c.buyer_read_at end,
    seller_read_at = case when new.sender_id = c.seller_id then new.created_at else c.seller_read_at end
  where c.id = new.conversation_id;
  return new;
end $$;
drop trigger if exists messages_after_insert on public.messages;
create trigger messages_after_insert after insert on public.messages
  for each row execute function public.on_message();

-- Mark a conversation as read (only your own side).
create or replace function public.mark_read(cid uuid) returns void
language sql security definer set search_path = public as $$
  update public.conversations set
    buyer_read_at = case when buyer_id = auth.uid() then now() else buyer_read_at end,
    seller_read_at = case when seller_id = auth.uid() then now() else seller_read_at end
  where id = cid and auth.uid() in (buyer_id, seller_id)
$$;

revoke all on public.conversations, public.messages from anon;
grant select, insert on public.conversations, public.messages to authenticated;
grant execute on function public.in_conversation(uuid), public.mark_read(uuid) to authenticated;

-- Live updates for new messages (row security still applies).
do $$ begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.conversations;
exception when duplicate_object then null; end $$;

-- Phone privacy: the account phone used to be copied into the public seller row.
-- It is never shown there, so remove it. Phones typed into a listing stay until the seller edits it.
update public.sellers set data = data - 'phone' where data ? 'phone';
