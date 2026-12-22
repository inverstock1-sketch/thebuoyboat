-- Synthetic legacy records only. Caller must have verified a disposable cluster.
do $$ begin
 if current_database() <> 'tbb_migration' or not exists
   (select 1 from tbb_lab_guard.marker where scope='TBB08_DISPOSABLE') then
   raise exception 'TBB15_DISPOSABLE_REQUIRED';
 end if;
end $$;
insert into auth.users(id,email) values
 ('00000000-0000-4000-8000-000000001501','seller@example.invalid'),
 ('00000000-0000-4000-8000-000000001502','buyer@example.invalid'),
 ('00000000-0000-4000-8000-000000001503','outsider@example.invalid');
insert into public.sellers(id,data) values
 ('00000000-0000-4000-8000-000000001501','{"name":"Example Marine","phone":"PRIVATE_TBB15","products":[{"id":"legacy-pump","title":"Synthetic bilge pump","price":45,"part":"LAB-15","phone":"PRIVATE_TBB15","ph":0}],"boats":[{"id":"legacy-boat","title":"Synthetic vessel","price":15000}],"rentals":[{"id":"legacy-rental","title":"Synthetic charter"}],"biz":[{"id":"legacy-biz","title":"Synthetic repair"}],"ads":[]}');
insert into public.profiles_private(id,full_name,phone) values
 ('00000000-0000-4000-8000-000000001501','Synthetic Seller','5550010010'),
 ('00000000-0000-4000-8000-000000001502','Synthetic Buyer','5550010011');
insert into public.conversations(id,item_key,buyer_id,seller_id,item_title) values
 ('00000000-0000-4000-8000-000000001504','legacy-pump','00000000-0000-4000-8000-000000001502','00000000-0000-4000-8000-000000001501','Synthetic bilge pump');
insert into public.messages(conversation_id,sender_id,body) values
 ('00000000-0000-4000-8000-000000001504','00000000-0000-4000-8000-000000001502','Synthetic existing message');
insert into public.notify_prefs(user_id,email_on,lang) values ('00000000-0000-4000-8000-000000001502',false,'en');
insert into public.push_subscriptions(endpoint,user_id,p256dh,auth)
 values ('https://example.invalid/legacy-device','00000000-0000-4000-8000-000000001502',repeat('x',87),repeat('x',22));
insert into storage.objects(bucket_id,owner_id,name)
 values ('photos','00000000-0000-4000-8000-000000001501','synthetic-existing.jpg');
