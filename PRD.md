# PRD — Khmer Tech Hub

> Source of truth for WHAT we build. Derived from the original SRS v1.1
> (not stored in this repository). If code and PRD disagree, the PRD wins —
> update one of them.

## 1. Product in one sentence

A phone-first web app giving Cambodian tech students **one trustworthy place** for
simplified tech news (EN + KH) and **every hackathon in Cambodia**, with content
prepared by an AI pipeline but **published only after human review**.

## 2. Target users

| User | Needs |
|---|---|
| Visitor (anonymous) | Browse feed, filter, search, read details, open original sources |
| Member (student) | Everything above + save/unsave items to a personal list |
| Admin (the two founders) | Full content control, draft review, source management, pipeline runs |
| Hackathon organiser | A "Submit a hackathon" contact link (manual entry by admins in v1) |

## 3. The core rule (never violate)

**Nothing is published automatically.** The AI pipeline only creates drafts
(`review_status: pending`). A human approves/edits/rejects via Telegram or the
admin panel. Publishing is an admin-only, idempotent action. Trustworthiness is
the product.

## 4. Feature list (v1)

### Feed (must)
- Home feed of published posts, newest first, card layout (cover, title, summary, category, source name)
- Category chips: AI / Programming / Startups / Events / Careers — client-side filter, no reload
- Load-more pagination
- Post detail: EN + optional KH summary/body, cover image, "Read the original" link

### Hackathons (must)
- Directory list: name, organiser, deadline, prize, location, online/in-person badge
- Filters: open/closed (computed from `registration_deadline`, UTC+7), online/in-person, free to enter (`is_free`)
- Detail page with countdown + "Apply on organiser's site" button
- Auto-archive when the deadline passes (should)

### Accounts (must / should)
- Email + Google sign-in; profile row auto-created on signup (DB trigger)
- Save/unsave posts and hackathons; Saved list on profile (should)

### Search (must)
- Postgres full-text search across posts + hackathons (title/summary)
- Designed empty states and not-found pages

### Admin panel (must)
- Role-gated (RLS `is_admin()`), side menu: Posts, Hackathons, Drafts, Sources, Runs
- Validated create/edit forms (React Hook Form + Zod), status control (draft/publish/archive)
- Cover image upload to Supabase Storage (`covers` bucket)
- Draft queue with reviewer identity and notes

### AI pipeline (must)
- Scheduled twice daily (07:00 & 17:00 Phnom Penh) via GitHub Actions cron → secret-protected API route, plus manual "Run now"
- Runs with a custom JWT whose role is `pipeline_worker`; never uses the service-role key
- Stages: read active sources → fetch (RSS direct / Claude web search) → de-duplicate (normalised URL + fuzzy title) → read full text → summarise (structured, EN+KH) → fact-check (second pass) → save draft → notify Telegram
- De-dup uses `source_url_norm`; drafts are submitted through `submit_draft(...)`, which uses `ON CONFLICT DO NOTHING` — duplicates are skipped, never fatal
- Per-run logging in `pipeline_runs` (counts, tokens, cost, errors) through `start_pipeline_run()` / `finish_pipeline_run()`; failure alert to Telegram

### Telegram review loop (must)
- Draft card with key facts + fact-check flags + Approve / Edit / Reject buttons
- Approve publishes atomically; Edit links to the admin edit page; Reject stores reason and blocks the URL
- Webhook secured with secret header; message edited to show who acted

## 5. Out of scope for v1 (do not build)

Comments · chat · mobile app · AI chatbot · user-written posts · automatic
publishing · scholarships/internships (all post-launch ideas).

## 6. Success criteria at launch

- Live on a real domain, phone-first quality, < ~2 s on 4G
- 30+ hackathons and 50+ posts published, all human-reviewed
- Pipeline produces reviewed drafts daily; run log healthy
- Security audit passed: non-admin cannot read drafts or write admin tables
- SEO basics: meta titles/descriptions, sitemap.xml, RSS, About page with AI-assisted disclosure

## 7. Data model

8 tables — see `supabase/migrations/001_init.sql` (executable truth) and
`supabase/schema.dbml` (diagram source). Statuses are CHECK-constrained:
posts/hackathons `draft / published / archived`; drafts `pending / approved / edited / rejected`.
