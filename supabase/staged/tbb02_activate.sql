-- TBB-02 / STEP B: TEST DATABASE ONLY, after catalog migration and candidate UI validation.
-- Tightens raw access; old clients reading sellers directly will no longer show all listings.
begin;
-- Abort if the additive migration has not been installed.
do $$ begin
  if to_regclass('public.seller_catalog') is null then raise exception 'catalog_missing'; end if;
end $$;
revoke all on table public.sellers from public, anon;
drop policy if exists "sellers public read" on public.sellers;
drop policy if exists "sellers owner or admin read" on public.sellers;
create policy "sellers owner or admin read" on public.sellers for select to authenticated
  using ((select auth.uid()) = id or (select public.is_admin()));
grant select, insert, update, delete on public.sellers to authenticated;

-- A catalog row may be read anonymously, but raw seller files never are.
-- Existing conversations and messages keep their participant-only read policies.
drop policy if exists "conv buyer insert" on public.conversations;
create policy "conv buyer insert" on public.conversations for insert to authenticated
  with check (auth.uid() = buyer_id and seller_id <> buyer_id and
    exists (select 1 from public.seller_catalog s where s.id = seller_id));
-- Only permit client-supplied fields used by the application. Server owns timestamps,
-- unread state and notification claims (including the identity-generated message id).
revoke insert on public.conversations, public.messages from public, anon, authenticated;
grant insert (item_key,item_title,buyer_id,seller_id,buyer_name,seller_name) on public.conversations to authenticated;
grant insert (conversation_id,sender_id,kind,body) on public.messages to authenticated;
revoke all on function public.is_admin(), public.in_conversation(uuid), public.mark_read(uuid) from public, anon;
grant execute on function public.is_admin(), public.in_conversation(uuid), public.mark_read(uuid) to authenticated;
revoke all on function public.on_message() from public, anon, authenticated;
-- Raw rows must no longer be a realtime feed. Existing UI reads seller_catalog instead.
do $$ begin
  if exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='sellers') then
    alter publication supabase_realtime drop table public.sellers;
  end if;
end $$;
commit;
