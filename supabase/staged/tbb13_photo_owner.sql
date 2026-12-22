-- TBB-13: candidate only, after baseline Storage setup.
-- The Storage remove API needs SELECT plus DELETE on the target objects.
-- Public image bytes keep the current public-bucket behavior. Metadata/listing
-- visibility is granted only to the authenticated object owner in photos.
begin;
drop policy if exists "photos owner select" on storage.objects;
create policy "photos owner select" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and owner_id = (select auth.uid())::text);
-- Preserve the existing owner-only DELETE policy; no other bucket is affected.
commit;
