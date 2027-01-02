# TASKS — build board (14-week plan)

> Update this file at the end of every session. Each AI session should start by
> reading the current phase. Legend: [ ] todo · [~] in progress · [x] done

## Phase 0 — Setup and foundations (week 1)
- [x] Git repo initialised, collaboration workflow agreed
- [x] Project context files created (PRD / RULES / TASKS / README / .env.example)
- [ ] Both computers: VS Code + Node.js (LTS) + Git + Prettier installed
- [ ] Accounts: GitHub, Supabase, Vercel, Telegram, Google (Stitch)
- [ ] Git practice: 5 branch → commit → merge rounds together
- [ ] Next.js "Learn" course up to CSS + displaying data

## Phase 1 — Design (week 2)
- [x] User flows written (visitor, member, admin, organiser)
- [x] Paper wireframes for every screen (photos kept)
- [x] Stitch design: Feed, Hackathon list/detail, Post detail, Login, Admin review
- [x] Design system in Stitch (colours, fonts, spacing tokens)
- [x] Khmer font tested early (Kantumruy Pro / Noto Sans Khmer)
- [x] Database schema diagram finalised (re-export PNG from supabase/schema.dbml)

## Phase 2 — Skeleton + database + login (weeks 3–4)

- [x] Database schema written (`supabase/migrations/001_init.sql`)
- [x] Create Next.js project at repo root (TS, Tailwind, App Router, src/)
- [ ] Push to GitHub, import into Vercel (auto-deploy on merge)
- [x] Add shadcn/ui
- [x] Create Supabase project, run 001_init.sql in SQL editor
- [x] Keys into `.env.local` (URL + anon/publishable key); server-only keys only when needed — never committed
- [x] Supabase client helpers (browser + server, App Router pattern)
- [x] Auth providers on: email + Google
- [x] `/login`, `/register`, account menu
- [ ] Verify `handle_new_user` trigger (signup → profiles row appears)
- [ ] Promote founders to `role = 'admin'` via SQL editor
- [x] Create `covers` storage bucket + upload policy
- [ ] Access spot-check: non-admin cannot read drafts / write admin tables; profile `role` + `telegram_user_id` stay private; pipeline role cannot publish

**Done when:** a user can register and log in.

## Phase 3 — Core pages (weeks 5–7)
- [ ] Week 5: Home feed `/` + post detail `/post/[id]` (cards, category chips, load more)
- [ ] Week 6: Hackathons `/hackathons` + detail `/hackathons/[id]` (filters, countdown, apply button)
- [ ] Week 7: Search, Saved items, Profile (empty states, not-found pages)

**Done when:** published test content displays correctly on a phone. Real hand-entered content is added in Phase 4.

## Phase 4 — Admin panel, manual entry (week 8)
- [ ] Admin layout with side menu: Posts, Hackathons, Drafts, Sources, Runs
- [ ] Post create/edit form (React Hook Form + Zod, all fields from schema)
- [ ] Hackathon form with date pickers
- [ ] Status control: save as draft / publish / archive
- [ ] Cover image upload to Storage
- [ ] Enter first 10 hackathons + 10 posts by hand (real content, real practice)

**Done when:** the site could launch with no AI at all.

## Phase 5 — AI pipeline (weeks 9–11)
- [ ] Mint a restricted custom JWT with `role: pipeline_worker`; store it server-side as `SUPABASE_PIPELINE_KEY` — never use the service-role key for the pipeline
- [ ] Sources table filled with trusted RSS + hackathon search queries
- [ ] Pipeline API route: fetch → de-duplicate → read → summarise (structured, Zod) → fact-check
- [ ] Prompt-injection defence (web content is data, never instructions)
- [ ] Pipeline calls `start_pipeline_run()`, `submit_draft(...)` (duplicates skipped via `ON CONFLICT DO NOTHING`), and `finish_pipeline_run()`
- [ ] GitHub Actions cron → secret-protected endpoint (07:00 & 17:00 ICT)
- [ ] `pipeline_runs` logging + cost caps

**Done when:** drafts appear in the admin panel automatically.

## Phase 6 — Telegram review (weeks 11–12)
- [ ] Bot sends draft cards with Approve / Edit / Reject
- [ ] Webhook with secret header; message edited to show who acted
- [ ] Approve → atomic publish; Edit → admin link; Reject → reason + URL blocked

**Done when:** the full loop works end to end.

## Phase 7 — Polish, test, launch (weeks 13–14)
- [ ] Phone bug hunt (1 hour each founder, list every issue)
- [ ] Performance: images compressed, < ~2 s on 4G
- [ ] Seed content: 30+ hackathons, 50+ posts, all reviewed
- [ ] Domain bought + connected in Vercel
- [ ] SEO: meta tags, sitemap.xml, RSS, About page with AI disclosure
- [ ] "Submit a hackathon" contact link
- [ ] Soft launch in class + tech Telegram groups → fix top 5 complaints → public launch

## Parking lot (post-v1 ideas, do NOT build now)
Comments · chat · mobile app · AI chatbot · user-written posts · auto-publishing · scholarships/internships
