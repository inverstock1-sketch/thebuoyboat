-- TBB-12: candidate anti-abuse migration. LAB / disposable sandbox only.
-- Apply after tbb02_activate.sql. Keep the existing inbox summary and client error.
begin;
-- Wait for any existing writes before seeding the private sliding-window ledger.
-- Coordinate a real deployment separately; this lock is not a live-site operation.
lock table public.messages in share row exclusive mode;
create table if not exists tbb_private.message_rate_state (
  sender_id uuid primary key references auth.users(id) on delete cascade,
  sent_at timestamptz[] not null,
  constraint message_rate_bounded check (cardinality(sent_at) between 1 and 20)
);
alter table tbb_private.message_rate_state enable row level security;
revoke all on table tbb_private.message_rate_state from public, anon, authenticated, service_role;

-- The row is locked by the INSERT ... ON CONFLICT UPDATE; the function always
-- receives that row's current committed state, rather than counting a stale
-- statement snapshot of the messages table. Clock is evaluated at the update.
create or replace function tbb_private.append_message_event(prior timestamptz[], event_time timestamptz)
returns timestamptz[] language plpgsql volatile set search_path = '' as $$
declare recent timestamptz[];
begin
  select coalesce(array_agg(t order by t), array[]::timestamptz[])
    into recent from unnest(prior) as points(t)
    where t > event_time - interval '1 minute';
  if cardinality(recent) >= 20 then
    raise exception 'rate_limited';
  end if;
  return array_append(recent, event_time);
end $$;
revoke all on function tbb_private.append_message_event(timestamptz[],timestamptz)
  from public, anon, authenticated, service_role;

-- Preserve recent messages when switching from the old count-based check.
-- Retain at most twenty timestamps per account; never copy message contents.
insert into tbb_private.message_rate_state(sender_id,sent_at)
select sender_id, array_agg(created_at order by created_at)
from (
  select sender_id,created_at,row_number() over(partition by sender_id order by created_at desc,id desc) as rn
  from public.messages where created_at > clock_timestamp() - interval '1 minute'
) recent where rn <= 20 group by sender_id
on conflict(sender_id) do nothing;

create or replace function public.on_message() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into tbb_private.message_rate_state as state(sender_id,sent_at)
    values(new.sender_id,array[clock_timestamp()])
    on conflict(sender_id) do update
      set sent_at = tbb_private.append_message_event(state.sent_at,clock_timestamp());
  -- Any rejection rolls back this insert and its message. Preserve participant
  -- read timestamps and conversation summary; never add a new client privilege.
  update public.conversations c set last_at = new.created_at, last_body = left(new.body, 140), last_sender = new.sender_id,
    buyer_read_at = case when new.sender_id = c.buyer_id then new.created_at else c.buyer_read_at end,
    seller_read_at = case when new.sender_id = c.seller_id then new.created_at else c.seller_read_at end
  where c.id = new.conversation_id;
  return new;
end $$;
revoke all on function public.on_message() from public, anon, authenticated;
commit;
