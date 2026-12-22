-- TBB-12: separate connections need committed synthetic rows. Disposable cluster only.
begin;
do $$ begin
 if to_regclass('tbb_lab_guard.marker') is null then raise exception 'TBB12_DISPOSABLE_CLUSTER_REQUIRED'; end if;
 if not exists(select 1 from tbb_lab_guard.marker where scope='TBB08_DISPOSABLE') then raise exception 'TBB12_DISPOSABLE_CLUSTER_REQUIRED'; end if;
 if exists(select 1 from auth.users) then raise exception 'TBB12_REQUIRES_EMPTY_FIXTURE'; end if;
end $$;
insert into auth.users(id,aud,role,email) values
 ('12000000-0000-4000-8000-000000000001','authenticated','authenticated','tbb12-buyer@example.invalid'),
 ('12000000-0000-4000-8000-000000000002','authenticated','authenticated','tbb12-seller-a@example.invalid'),
 ('12000000-0000-4000-8000-000000000003','authenticated','authenticated','tbb12-seller-b@example.invalid');
insert into public.sellers(id,data) values
 ('12000000-0000-4000-8000-000000000002','{"name":"Synthetic A","products":[{"id":"tbb12-a","title":"Fixture A","price":1}]}'),
 ('12000000-0000-4000-8000-000000000003','{"name":"Synthetic B","products":[{"id":"tbb12-b","title":"Fixture B","price":1}]}');
insert into public.conversations(id,item_key,item_title,buyer_id,seller_id,buyer_name,seller_name)
 values
 ('12000000-0000-4000-8000-000000000011','tbb12-a','Fixture A','12000000-0000-4000-8000-000000000001','12000000-0000-4000-8000-000000000002','Buyer','Seller A'),
 ('12000000-0000-4000-8000-000000000012','tbb12-b','Fixture B','12000000-0000-4000-8000-000000000001','12000000-0000-4000-8000-000000000003','Buyer','Seller B');
select set_config('request.jwt.claim.sub','12000000-0000-4000-8000-000000000001',true);
set local role authenticated;
insert into public.messages(conversation_id,sender_id,kind,body)
 select '12000000-0000-4000-8000-000000000011','12000000-0000-4000-8000-000000000001','text','synthetic seed' from generate_series(1,19);
reset role;
commit;
