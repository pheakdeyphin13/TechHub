# Khmer Tech Hub

A phone-first tech news feed and hackathon directory for Cambodian tech students.
Two-person beginner team, building with AI assistance.

## Start here

- **PRD.md** — what we are building; source of truth for features.
- **RULES.md** — stack, security, and workflow rules; never violate.
- **TASKS.md** — current phase and build board.
- **CLAUDE.md** — entry point for AI assistants.
- **supabase/migrations/001_init.sql** + **supabase/schema.dbml** — canonical data model.

## Roles

- **Visitor:** browse feed and hackathons, no login needed.
- **Member:** logged-in user, can save/unsave items to their profile.
- **Admin:** full content control via `/admin` — add, edit, publish, archive.

## Core rule

Nothing publishes automatically. The AI pipeline only creates pending drafts.
A human approves via Telegram or `/admin` before anything becomes public.

The pipeline uses the restricted `pipeline_worker` database role (custom JWT),
never the Supabase service-role key. It submits drafts through `submit_draft(...)`
and cannot read drafts, change review fields, or publish.

## Stack

- Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui
- Supabase: database, auth (email + Google), file storage
- React Hook Form + Zod for validation
- Hosting: Vercel. Repo: GitHub.

## Current database state

`supabase/migrations/001_init.sql` has been applied to the Supabase project.

- Clients can read only `id`, `username`, `avatar_url`, `university`, and
  `created_at` from `profiles`; `role` and `telegram_user_id` are private.
- Members can update only `username`, `avatar_url`, and `university`.
- Deduplication uses generated `source_url_norm` with unique indexes.
  `submit_draft(...)` uses `ON CONFLICT (source_url_norm) DO NOTHING`, so repeated
  pipeline URLs are skipped. Admin-side post/hackathon inserts can use the same
  conflict target.
- Further schema changes must be new numbered files in `supabase/migrations/`;
  do not edit the applied `001_init.sql`.

## Conventions

- SQL migrations in `supabase/migrations/`.
- UI components in `src/components/`; pages in `src/app/`.
- Mobile-first: every screen works at phone width.
- Times stored in UTC, displayed in `Asia/Phnom_Penh` (UTC+7).

## Working with AI

- One feature per response.
- If code fails, explain the error first, then fix.
- Explain any new concept in one short paragraph.
- If a request conflicts with the docs, say so instead of guessing.
