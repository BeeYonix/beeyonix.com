-- BeeYonix Admin + Blog CMS
-- Run this entire file in Supabase SQL Editor for project llaqsehvuvktezixaktm.
-- Do not put the Supabase secret key in this file or in browser code.

begin;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default 'BeeYonix Admin',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  phone text not null check (char_length(phone) between 7 and 24),
  email text not null check (char_length(email) <= 254),
  service text not null check (char_length(service) between 2 and 120),
  message text not null check (char_length(message) between 5 and 5000),
  consent boolean not null default false,
  source_path text not null default '/contact',
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed')),
  admin_notes text not null default ''
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  title text not null check (char_length(title) between 5 and 180),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt text not null default '' check (char_length(excerpt) <= 500),
  content_html text not null default '',
  category text not null default 'General',
  author text not null default 'BeeYonix Team',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  seo_title text not null default '' check (char_length(seo_title) <= 180),
  meta_description text not null default '' check (char_length(meta_description) <= 320),
  primary_keyword text not null default '',
  secondary_keywords text[] not null default '{}',
  canonical_url text not null default '',
  cover_image_url text not null default '',
  cover_image_alt text not null default '',
  faqs jsonb not null default '[]'::jsonb check (jsonb_typeof(faqs) = 'array'),
  schema_mode text not null default 'auto' check (schema_mode in ('auto', 'custom')),
  custom_schema jsonb,
  reading_minutes integer not null default 1 check (reading_minutes between 1 and 240)
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);
create index if not exists blog_posts_status_published_idx on public.blog_posts (status, published_at desc);
create index if not exists blog_posts_category_idx on public.blog_posts (category);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists admin_users_set_updated_at on public.admin_users;
create trigger admin_users_set_updated_at before update on public.admin_users
for each row execute function public.set_updated_at();
drop trigger if exists enquiries_set_updated_at on public.enquiries;
create trigger enquiries_set_updated_at before update on public.enquiries
for each row execute function public.set_updated_at();
drop trigger if exists blog_posts_set_updated_at on public.blog_posts;
create trigger blog_posts_set_updated_at before update on public.blog_posts
for each row execute function public.set_updated_at();

-- SECURITY DEFINER prevents policy recursion when admin_users is itself protected by RLS.
create or replace function public.is_beeyonix_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.admin_users au
    where au.user_id = auth.uid() and au.is_active = true
  );
$$;

revoke all on function public.is_beeyonix_admin() from public;
grant execute on function public.is_beeyonix_admin() to authenticated;

revoke all on public.admin_users from anon, authenticated;
revoke all on public.enquiries from anon, authenticated;
revoke all on public.blog_posts from anon, authenticated;

alter table public.admin_users enable row level security;
alter table public.enquiries enable row level security;
alter table public.blog_posts enable row level security;

-- Only an authenticated account can read its own allow-list row.
drop policy if exists admin_users_select_self on public.admin_users;
create policy admin_users_select_self on public.admin_users
for select to authenticated
using (user_id = auth.uid());

-- Enquiries: no anonymous table insert/select. The Vercel endpoint validates and
-- throttles form submissions, then writes with a server-only Supabase secret key.
-- Only active admins can read and manage records.
drop policy if exists enquiries_admin_select on public.enquiries;
create policy enquiries_admin_select on public.enquiries
for select to authenticated using (public.is_beeyonix_admin());
drop policy if exists enquiries_admin_update on public.enquiries;
create policy enquiries_admin_update on public.enquiries
for update to authenticated using (public.is_beeyonix_admin()) with check (public.is_beeyonix_admin());
drop policy if exists enquiries_admin_delete on public.enquiries;
create policy enquiries_admin_delete on public.enquiries
for delete to authenticated using (public.is_beeyonix_admin());

-- Public readers can see only published posts. Active admins can manage all posts.
drop policy if exists blog_posts_public_read on public.blog_posts;
create policy blog_posts_public_read on public.blog_posts
for select to anon, authenticated
using (status = 'published' and published_at is not null and published_at <= now());
drop policy if exists blog_posts_admin_read on public.blog_posts;
create policy blog_posts_admin_read on public.blog_posts
for select to authenticated using (public.is_beeyonix_admin());
drop policy if exists blog_posts_admin_insert on public.blog_posts;
create policy blog_posts_admin_insert on public.blog_posts
for insert to authenticated with check (public.is_beeyonix_admin());
drop policy if exists blog_posts_admin_update on public.blog_posts;
create policy blog_posts_admin_update on public.blog_posts
for update to authenticated using (public.is_beeyonix_admin()) with check (public.is_beeyonix_admin());
drop policy if exists blog_posts_admin_delete on public.blog_posts;
create policy blog_posts_admin_delete on public.blog_posts
for delete to authenticated using (public.is_beeyonix_admin());

-- Minimal grants: the RLS policies above remain the authority for every row.
grant select on public.admin_users to authenticated;
grant select, update, delete on public.enquiries to authenticated;
-- Vercel's server-only Supabase secret key uses service_role. It only needs
-- INSERT to accept enquiries; RLS stays enabled and public roles remain denied.
grant insert on public.enquiries to service_role;
grant select on public.blog_posts to anon, authenticated;
grant insert, update, delete on public.blog_posts to authenticated;

-- Publicly readable media; only active admins can upload, replace or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-media', 'blog-media', true, 8388608, array['image/jpeg','image/png','image/webp','image/gif','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 8388608,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','image/avif'];

drop policy if exists blog_media_public_read on storage.objects;
create policy blog_media_public_read on storage.objects
for select to anon, authenticated using (bucket_id = 'blog-media');
drop policy if exists blog_media_admin_insert on storage.objects;
create policy blog_media_admin_insert on storage.objects
for insert to authenticated with check (bucket_id = 'blog-media' and public.is_beeyonix_admin());
drop policy if exists blog_media_admin_update on storage.objects;
create policy blog_media_admin_update on storage.objects
for update to authenticated using (bucket_id = 'blog-media' and public.is_beeyonix_admin())
with check (bucket_id = 'blog-media' and public.is_beeyonix_admin());
drop policy if exists blog_media_admin_delete on storage.objects;
create policy blog_media_admin_delete on storage.objects
for delete to authenticated using (bucket_id = 'blog-media' and public.is_beeyonix_admin());

commit;

-- AFTER creating the admin account in Supabase Authentication, run this separately
-- (replace the email and name; do not expose any key here):
-- insert into public.admin_users (user_id, email, full_name)
-- select id, email, 'BeeYonix Admin'
-- from auth.users
-- where lower(email) = lower('admin@beeyonix.com')
-- on conflict (user_id) do update
-- set email = excluded.email, full_name = excluded.full_name, is_active = true;
