-- The BuoyBoat: remove phone numbers from listings posted before phones became optional.
-- Listings posted with "Show my phone on this listing" checked (ph = 1) keep their phone.
-- Run once in Supabase → SQL Editor. Safe to run again.
update public.sellers s set data = jsonb_set(s.data, '{boats}',
  (select coalesce(jsonb_agg(case when coalesce(i->>'ph','0') = '1' then i else i - 'phone' end), '[]'::jsonb)
   from jsonb_array_elements(s.data->'boats') i))
where jsonb_typeof(s.data->'boats') = 'array';

update public.sellers s set data = jsonb_set(s.data, '{products}',
  (select coalesce(jsonb_agg(case when coalesce(i->>'ph','0') = '1' then i else i - 'phone' end), '[]'::jsonb)
   from jsonb_array_elements(s.data->'products') i))
where jsonb_typeof(s.data->'products') = 'array';

update public.sellers s set data = jsonb_set(s.data, '{rentals}',
  (select coalesce(jsonb_agg(case when coalesce(i->>'ph','0') = '1' then i else i - 'phone' end), '[]'::jsonb)
   from jsonb_array_elements(s.data->'rentals') i))
where jsonb_typeof(s.data->'rentals') = 'array';

