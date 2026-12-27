# Khmer Tech Hub

A tech news feed + hackathon directory for Cambodian tech students.
Two-person beginner team, pair development, AI-assisted.

**Core rule:** nothing publishes automatically — the AI pipeline only drafts, a
human approves every item via Telegram before it appears on the site.

## Documentation

| File | Read it for |
|---|---|
| [PRD.md](PRD.md) | What we are building (features, scope, success criteria) |
| [RULES.md](RULES.md) | How we build (stack, conventions, security, AI workflow) |
| [TASKS.md](TASKS.md) | Current status and what's next (14-week plan) |
| [GIT-CHEATSHEET.md](GIT-CHEATSHEET.md) | The git commands we actually use |

## Project structure

```
khmer-tech-hub/
├── PRD.md               # product requirements (what)
├── RULES.md             # conventions + security rules (how)
├── TASKS.md             # task board (when)
├── supabase/
│   ├── migrations/      # numbered SQL files — the only way the DB changes
│   └── schema.dbml      # diagram source (import at dbdiagram.io)
├── src/                 # Next.js app (created in Phase 2)
│   ├── app/             # pages (App Router)
│   ├── components/      # UI components
│   └── types/           # shared TypeScript types
└── .env.local           # secrets — NEVER committed
```

## Setup (new machine)

```bash
git clone <repo-url> && cd khmer-tech-hub
npm install
cp .env.example .env.local    # then fill in real values (Supabase dashboard → API)
```

Apply the database (if not already applied): Supabase dashboard → SQL editor →
paste `supabase/migrations/001_init.sql` → Run.

```bash
npm run dev                   # http://localhost:3000
```

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui ·
Supabase (Postgres, Auth, Storage) · Vercel · Anthropic API · Telegram Bot API.

See RULES.md before making architectural changes.

## DATA MODEL (source of truth: supabase/migrations/001_init.sql + supabase/schema.dbml — matches SRS v1.1 §10)

- profiles (id = auth.users.id, username, role: student/admin, telegram_user_id)
- posts (bilingual: title_en/kh, summary_en/kh, category, source_url, status: draft/published/archived)
- hackathons (name, organiser, description_en/kh, registration_deadline, event_start/end,
  prize, eligibility, location, is_online, is_free, status)
- sources (kind: rss/website/search_query, query, topic, trust_level, is_active)
- drafts (item_type: post/hackathon, payload JSONB, review_status: pending/approved/edited/rejected,
  links to at most one published post_id or hackathon_id)
- saved_posts + saved_hackathons (typed junction tables, composite PK user_id + item_id)
  — there is NO saved_items table
- pipeline_runs (items_found/new/skipped, input_tokens, output_tokens, cost_usd, error)
- De-duplication uses the generated source_url_norm column (URL minus query string)
  with a unique index; pipeline inserts use ON CONFLICT (source_url_norm) DO NOTHING —
  duplicates are skipped, never fatal

## HOW TO WORK WITH ME (AI sessions)

- Read CLAUDE.md, RULES.md and the current phase of TASKS.md first
- One feature per response — never generate multiple features at once
- If code fails, explain the error first, then fix
- Explain any new concept in one short paragraph
- If a request conflicts with this file, tell me instead of guessing
