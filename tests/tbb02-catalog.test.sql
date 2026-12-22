-- Run only on a disposable database after setup/messages/notifications and all three
-- TBB-02 staged scripts. Deliberately uses synthetic data; transaction always rolls back.
begin;
do $$
declare
  raw jsonb := '{"name":"Demo Seller","phone":"PRIVATE","birth_date":"PRIVATE","plan":{"id":"extra"},"agreeV":"PRIVATE","products":[{"id":"p1","title":"Pump","price":20,"phone":"PRIVATE","ph":0,"extra":{"email":"PRIVATE"},"ps":{"fits":"Model A","unexpected":{"secret":"PRIVATE"}},"photos":[{"a":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","private":"PRIVATE"},{"a":"invalid"}]},{"id":"p2","title":"Filter","phone":"PUBLIC","ph":1}],"boats":[{"id":"b1","specs":{"make":"Boat","more":"Text","unexpected":"PRIVATE","elec":["gps","PRIVATE"]}}],"rentals":[{"id":"r1","from":"miami","incl":["capitan","PRIVATE"]}],"biz":[{"id":"n1","addr":"Public shop"}],"ads":[{"id":"ad1","p":"Public business contact"}]}'::jsonb;
  projected jsonb;
begin
  projected := tbb_private.project_catalog(raw);
  if position('PRIVATE' in projected::text)>0 then raise exception 'private data in projection'; end if;
  if projected->>'name' is distinct from 'Demo Seller' or projected->'products'->0->>'title' is distinct from 'Pump' then raise exception 'known field lost'; end if;
  if projected->'products'->0->'ps'->>'fits' is distinct from 'Model A' then raise exception 'product specification lost'; end if;
  if projected->'products'->1->>'phone' is distinct from 'PUBLIC' then raise exception 'opt-in phone lost'; end if;
  if jsonb_array_length(projected->'products'->0->'photos') is distinct from 1 then raise exception 'photo sanitization failed'; end if;
  if projected->'boats'->0->'specs'->'elec' is distinct from '["gps"]'::jsonb then raise exception 'boat electronics invalid'; end if;
  if projected->'rentals'->0->'incl' is distinct from '["capitan"]'::jsonb then raise exception 'rental extras invalid'; end if;
  if projected->'biz'->0->>'addr' is distinct from 'Public shop' or projected->'ads'->0->>'p' is distinct from 'Public business contact' then raise exception 'public business details lost'; end if;
  if tbb_private.project_catalog('{"products":{},"boats":42}'::jsonb)->'products' is distinct from '[]'::jsonb then raise exception 'malformed source fails projection'; end if;
  if not tbb_private.push_endpoint_allowed('https://fcm.googleapis.com/fcm/send/mock') then raise exception 'valid endpoint denied'; end if;
  if tbb_private.push_endpoint_allowed('https://not-approved.example/mock') then raise exception 'unsupported endpoint accepted'; end if;
  if has_table_privilege('anon','public.sellers','select') then raise exception 'anon raw data grant'; end if;
  if not has_table_privilege('anon','public.seller_catalog','select') then raise exception 'anon catalog grant missing'; end if;
  if has_table_privilege('authenticated','public.seller_catalog','insert') then raise exception 'catalog is writable'; end if;
  if has_column_privilege('authenticated','public.messages','created_at','insert') then raise exception 'client can set timestamp'; end if;
  if has_function_privilege('authenticated','public.claim_notify_test(uuid)','execute') then raise exception 'client can bypass notification gate'; end if;
end $$;
-- Exercise actual RLS using synthetic users in a disposable Supabase environment.
insert into auth.users(id,aud,role,email,created_at,updated_at) values
 ('11111111-1111-4111-8111-111111111111','authenticated','authenticated','tbb02-seller-a@example.invalid',now(),now()),
 ('22222222-2222-4222-8222-222222222222','authenticated','authenticated','tbb02-seller-b@example.invalid',now(),now());
insert into public.sellers(id,data) values
 ('11111111-1111-4111-8111-111111111111','{"name":"A","phone":"PRIVATE","products":[{"id":"p1","title":"Test A"}]}'),
 ('22222222-2222-4222-8222-222222222222','{"name":"B","phone":"PRIVATE","products":[{"id":"p2","title":"Test B"}]}');
set local role anon;
do $$ begin
 if (select count(*) from public.seller_catalog where id in ('11111111-1111-4111-8111-111111111111','22222222-2222-4222-8222-222222222222'))<>2 then raise exception 'catalog visibility'; end if;
 if exists(select 1 from public.seller_catalog where data ? 'phone') then raise exception 'account phone in catalog'; end if;
end $$;
reset role;
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',true);
set local role authenticated;
do $$ begin
 if not exists(select 1 from public.sellers where id='11111111-1111-4111-8111-111111111111') then raise exception 'owner lost access'; end if;
 if exists(select 1 from public.sellers where id='22222222-2222-4222-8222-222222222222') then raise exception 'other seller exposed'; end if;
 if (select count(*) from public.seller_catalog where id in ('11111111-1111-4111-8111-111111111111','22222222-2222-4222-8222-222222222222'))<>2 then raise exception 'catalog lost'; end if;
end $$;
reset role;
rollback;
