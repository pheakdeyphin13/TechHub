-- ============================================================================
-- Khmer Tech Hub — covers storage bucket + policies (002_covers_bucket.sql)
-- Run in the Supabase SQL Editor (or via `supabase db push`).
-- Matches RULES.md: SQL changes live in numbered migrations; never edit 001_init.sql.
-- ============================================================================

-- 1. Create the public "covers" bucket (idempotent)
--    - 5 MB max file size
--    - Common web image formats only
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'covers',
  'covers',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- 2. Storage RLS policies on storage.objects
--    - Anyone can view cover images
--    - Only admins (public.is_admin()) can upload, replace, or delete covers

drop policy if exists "covers_public_read" on storage.objects;
create policy "covers_public_read"
  on storage.objects for select
  using (bucket_id = 'covers');

drop policy if exists "covers_admin_insert" on storage.objects;
create policy "covers_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'covers' and public.is_admin());

drop policy if exists "covers_admin_update" on storage.objects;
create policy "covers_admin_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'covers' and public.is_admin())
  with check (bucket_id = 'covers' and public.is_admin());

drop policy if exists "covers_admin_delete" on storage.objects;
create policy "covers_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'covers' and public.is_admin());
