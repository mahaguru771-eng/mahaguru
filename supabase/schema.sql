-- =====================================================================
-- Maha Guru: database setup for Supabase
-- Run this ONCE in Supabase: SQL Editor > New query > paste > Run.
--
-- BEFORE YOU RUN IT: scroll to the very end and replace
-- OWNER_EMAIL_HERE with the email address of the website owner.
-- That email is the only one allowed to edit the website.
-- Running it a second time is safe.
-- =====================================================================

-- 1. Who is allowed to edit the website ----------------------------------
create table if not exists public.admins (
  email text primary key
);
alter table public.admins enable row level security;

-- True when the person making the request is signed in with an email on the admins list.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admins a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "Admins can see the admin list" on public.admins;
create policy "Admins can see the admin list"
  on public.admins for select
  using (public.is_admin());

-- 2. The website content (one row holds the whole site) -----------------
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;

drop policy if exists "Anyone can read the website content" on public.site_content;
create policy "Anyone can read the website content"
  on public.site_content for select
  using (true);

drop policy if exists "Admins can add website content" on public.site_content;
create policy "Admins can add website content"
  on public.site_content for insert
  with check (public.is_admin());

drop policy if exists "Admins can change website content" on public.site_content;
create policy "Admins can change website content"
  on public.site_content for update
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Messages sent through the website forms ----------------------------
create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  kind text not null check (char_length(kind) < 40),
  data jsonb not null check (octet_length(data::text) < 20000),
  created_at timestamptz not null default now()
);
alter table public.submissions enable row level security;

-- Visitors can send a message, but cannot read anyone's messages.
drop policy if exists "Anyone can send a form" on public.submissions;
create policy "Anyone can send a form"
  on public.submissions for insert
  with check (true);

drop policy if exists "Admins can read messages" on public.submissions;
create policy "Admins can read messages"
  on public.submissions for select
  using (public.is_admin());

drop policy if exists "Admins can delete messages" on public.submissions;
create policy "Admins can delete messages"
  on public.submissions for delete
  using (public.is_admin());

-- 4. Table permissions ---------------------------------------------------
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
grant insert on public.submissions to anon, authenticated;
grant select, delete on public.submissions to authenticated;
grant select on public.admins to authenticated;

-- 5. File storage for photos and videos (public to view, admins only to change)
insert into storage.buckets (id, name, public, file_size_limit)
values ('site-media', 'site-media', true, 52428800) -- 50 MB per file
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists "Anyone can view site media" on storage.objects;
create policy "Anyone can view site media"
  on storage.objects for select
  using (bucket_id = 'site-media');

drop policy if exists "Admins can upload site media" on storage.objects;
create policy "Admins can upload site media"
  on storage.objects for insert
  with check (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admins can replace site media" on storage.objects;
create policy "Admins can replace site media"
  on storage.objects for update
  using (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admins can delete site media" on storage.objects;
create policy "Admins can delete site media"
  on storage.objects for delete
  using (bucket_id = 'site-media' and public.is_admin());

-- 6. THE OWNER: replace the email below, then run ------------------------
insert into public.admins (email)
values ('mahaguru771@gmail.com')
on conflict do nothing;
