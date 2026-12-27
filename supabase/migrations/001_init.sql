-- ============================================================================
-- Khmer Tech Hub — initial database schema (001_init.sql)
-- Matches: SRS v1.1 §10 (Data Model Summary), supabase/schema.dbml,
--          docs_assets/khmer-tech-hub-db-schema.png
-- Run in the Supabase SQL editor, or `supabase db push`.
-- Never modify the database via dashboard clicks only (see readme.md).
-- ============================================================================

create extension if not exists "pgcrypto"; -- gen_random_uuid()

-- ============================================================ helper functions

-- Auto-create a profile row when a user signs up (SRS FR-08).
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS helper. security definer avoids infinite recursion when policies on
-- profiles need to read profiles (spec §11.2: admin comes from server-side
-- metadata; users can never write their own role).
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- updated_at maintenance (posts / hackathons)
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- published_at is set automatically when status becomes published, and
-- cleared otherwise (spec §10 integrity rules)
create or replace function public.set_published_at()
returns trigger language plpgsql as $$
begin
  if new.status = 'published' and old.status is distinct from 'published' then
    new.published_at = coalesce(new.published_at, now());
  elsif new.status <> 'published' then
    new.published_at = null;
  end if;
  return new;
end;
$$;

-- ================================================================== profiles

create table public.profiles (
  id               uuid primary key references auth.users(id) on delete cascade,
  username         text not null unique,
  avatar_url       text,
  university       text,
  role             text not null default 'student'
                   check (role in ('student', 'admin')),
  telegram_user_id bigint unique,          -- identity for Telegram reviewers (spec §10)
  created_at       timestamptz not null default now()
);

-- ====================================================================== posts

create table public.posts (
  id              uuid primary key default gen_random_uuid(),
  title_en        text not null,
  title_kh        text,
  summary_en      text,
  summary_kh      text,
  body_en         text,
  body_kh         text,
  category        text not null
                  check (category in ('AI', 'Programming', 'Startups', 'Events', 'Careers')),
  tags            text[] not null default '{}',
  cover_image_url text,
  source_name     text,
  source_url      text,
  -- normalised URL for de-duplication (FR-15): strips the query string
  -- (tracking params) and any trailing slash, computed by the database
  source_url_norm text generated always as (
    regexp_replace(split_part(source_url, '?', 1), '/+$', '')
  ) stored,
  status          text not null default 'draft'
                  check (status in ('draft', 'published', 'archived')),
  published_at    timestamptz,
  created_by      uuid references public.profiles(id),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- uniqueness on the NORMALISED value, never the raw string (spec §10):
-- ?utm_source=... variants of the same article are true duplicates
create unique index posts_source_url_norm_key
  on public.posts (source_url_norm)
  where source_url_norm is not null;

-- feed ordering (FR-01)
create index posts_published_at_idx
  on public.posts (published_at desc)
  where status = 'published';

create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

create trigger posts_set_published_at
  before insert or update on public.posts
  for each row execute function public.set_published_at();

-- ================================================================ hackathons

create table public.hackathons (
  id                    uuid primary key default gen_random_uuid(),
  name                  text not null,
  organiser             text,
  description_en        text,
  description_kh        text,
  eligibility           text,
  location              text,
  is_online             boolean not null default false,
  is_free               boolean not null default true,   -- "free to enter" filter (SRS §3)
  registration_deadline timestamptz,                     -- UTC; open/closed computed from it (FR-05)
  event_start           date,
  event_end             date,
  prize                 text,
  cover_image_url       text,
  website_url           text,
  source_url            text,
  source_url_norm       text generated always as (
    regexp_replace(split_part(source_url, '?', 1), '/+$', '')
  ) stored,
  status                text not null default 'draft'
                        check (status in ('draft', 'published', 'archived')),
  published_at          timestamptz,
  created_by            uuid references public.profiles(id),
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  check (event_end is null or event_start is null or event_end >= event_start)
);

create unique index hackathons_source_url_norm_key
  on public.hackathons (source_url_norm)
  where source_url_norm is not null;

create index hackathons_deadline_idx
  on public.hackathons (registration_deadline);

create trigger hackathons_set_updated_at
  before update on public.hackathons
  for each row execute function public.set_updated_at();

create trigger hackathons_set_published_at
  before insert or update on public.hackathons
  for each row execute function public.set_published_at();

-- =================================================================== sources

create table public.sources (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  url         text not null,
  kind        text not null check (kind in ('rss', 'website', 'search_query')),
  query       text,                        -- required for search_query sources (Claude web search)
  topic       text not null check (topic in ('news', 'hackathon')),
  trust_level int not null default 3 check (trust_level between 1 and 5),
  is_active   boolean not null default true,
  check (kind <> 'search_query' or query is not null)
);

-- ============================================================= pipeline_runs

create table public.pipeline_runs (
  id            uuid primary key default gen_random_uuid(),
  started_at    timestamptz not null default now(),
  finished_at   timestamptz,
  items_found   int not null default 0,
  items_new     int not null default 0,
  items_skipped int not null default 0,
  input_tokens  int not null default 0,
  output_tokens int not null default 0,
  cost_usd      numeric(10,4) not null default 0,
  error         text
);

-- ==================================================================== drafts

create table public.drafts (
  id                  uuid primary key default gen_random_uuid(),
  item_type           text not null check (item_type in ('post', 'hackathon')),
  payload             jsonb not null,      -- Zod-validated AI output (spec §10)
  source_url          text not null,
  source_url_norm     text generated always as (
    regexp_replace(split_part(source_url, '?', 1), '/+$', '')
  ) stored,
  source_id           uuid references public.sources(id),
  run_id              uuid references public.pipeline_runs(id),
  unsupported_claims  jsonb,               -- fact-check flags (FR-17, "Needs attention")
  review_status       text not null default 'pending'
                      check (review_status in ('pending', 'approved', 'edited', 'rejected')),
  reviewed_by         uuid references public.profiles(id),
  reviewed_at         timestamptz,
  notes               text,                -- rejection reason lives here too (FR-19)
  telegram_message_id bigint,              -- edit the Telegram card in place (FR-18)
  post_id             uuid references public.posts(id),       -- set on publish (spec §10)
  hackathon_id        uuid references public.hackathons(id),  -- set on publish (spec §10)
  created_at          timestamptz not null default now(),
  -- at most one published link, and it must match item_type (spec §10)
  check (
    (item_type = 'post' and hackathon_id is null)
    or
    (item_type = 'hackathon' and post_id is null)
  ),
  check (reviewed_by is null or reviewed_at is not null)
);

-- duplicates are SKIPPED, not fatal: the pipeline inserts with
--   on conflict (source_url_norm) do nothing
-- so one repeated URL can never crash a run (spec FR-15 / FR-19)
create unique index drafts_source_url_norm_key
  on public.drafts (source_url_norm);

create index drafts_pending_idx
  on public.drafts (review_status)
  where review_status = 'pending';

-- ================================================ saved_posts / saved_hackathons

-- Typed junction tables (not a polymorphic saved_items): every save carries a
-- real foreign key, and the composite PK makes double-saving harmless (spec §10)
create table public.saved_posts (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  post_id    uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table public.saved_hackathons (
  user_id      uuid not null references public.profiles(id) on delete cascade,
  hackathon_id uuid not null references public.hackathons(id) on delete cascade,
  created_at   timestamptz not null default now(),
  primary key (user_id, hackathon_id)
);

-- ======================================================================= RLS
-- Launch criterion 6 (SRS §11.3): a non-admin account cannot read drafts or
-- write any admin table. The pipeline uses the service-role key, which
-- bypasses RLS; it can never publish — only insert drafts (core rule).

alter table public.profiles       enable row level security;
alter table public.posts          enable row level security;
alter table public.hackathons     enable row level security;
alter table public.sources        enable row level security;
alter table public.drafts         enable row level security;
alter table public.pipeline_runs  enable row level security;
alter table public.saved_posts    enable row level security;
alter table public.saved_hackathons enable row level security;

-- profiles ------------------------------------------------------------------
create policy "profiles_public_read"
  on public.profiles for select using (true);

create policy "profiles_self_update"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- users may edit their own display fields but NEVER their role (spec §11.2)
revoke update on public.profiles from authenticated;
grant update (username, avatar_url, university) on public.profiles to authenticated;

-- posts / hackathons ----------------------------------------------------------
-- public read = published rows only; admins do everything (spec §9.2)
create policy "posts_public_read_published"
  on public.posts for select using (status = 'published');
create policy "posts_admin_all"
  on public.posts for all
  using (public.is_admin()) with check (public.is_admin());

create policy "hackathons_public_read_published"
  on public.hackathons for select using (status = 'published');
create policy "hackathons_admin_all"
  on public.hackathons for all
  using (public.is_admin()) with check (public.is_admin());

-- sources / drafts / pipeline_runs --------------------------------------------
-- admin-only; nothing here is public (FR-13)
create policy "sources_admin_all"
  on public.sources for all
  using (public.is_admin()) with check (public.is_admin());

create policy "drafts_admin_all"
  on public.drafts for all
  using (public.is_admin()) with check (public.is_admin());

create policy "pipeline_runs_admin_all"
  on public.pipeline_runs for all
  using (public.is_admin()) with check (public.is_admin());

-- saved items ------------------------------------------------------------------
-- a member sees and manages only their own saves (FR-09)
create policy "saved_posts_own_select"
  on public.saved_posts for select using (auth.uid() = user_id);
create policy "saved_posts_own_insert"
  on public.saved_posts for insert with check (auth.uid() = user_id);
create policy "saved_posts_own_delete"
  on public.saved_posts for delete using (auth.uid() = user_id);

create policy "saved_hackathons_own_select"
  on public.saved_hackathons for select using (auth.uid() = user_id);
create policy "saved_hackathons_own_insert"
  on public.saved_hackathons for insert with check (auth.uid() = user_id);
create policy "saved_hackathons_own_delete"
  on public.saved_hackathons for delete using (auth.uid() = user_id);

-- ===================================================================== notes
-- Storage (cover images): create a bucket "covers" in the Supabase dashboard
-- and a storage policy allowing admins to upload; public read for images.
-- (Storage policies live outside this migration.)
