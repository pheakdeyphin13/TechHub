# Khmer Tech Hub — Project Context

   A tech news feed + hackathon directory for Cambodian tech students.
   Two-person beginner team, building with AI assistance.

   ## ROLES
   - Visitor: browse feed & hackathons, no login needed
   - Member: logged-in user, can save/unsave items to their profile
   - Admin: full control via /admin — add, edit, publish, archive posts and hackathons

   ## CORE RULE (never violate)
   Nothing publishes automatically. AI pipeline only creates drafts (status: pending).
   A human approves via Telegram or /admin before anything becomes public.

   ## STACK (always use this)
   - Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui
   - Supabase: database, auth (email + Google), file storage
   - React Hook Form + Zod for validation
   - Hosting: Vercel. Repo: GitHub.

   ## CONVENTIONS
   - SQL migrations in supabase/migrations/ (never modify DB via dashboard clicks only)
   - UI components in src/components/, page components in src/app/
   - Mobile-first: every screen must work at phone width
   - Times stored as UTC timestamps, displayed in Asia/Phnom_Penh (UTC+7)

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

   ## OUT OF SCOPE (do not build)
   Comments, chat, mobile app, AI chatbot, user-written posts, auto-publishing.

   ## HOW TO WORK WITH ME
   - One feature per response — never generate multiple features at once
   - If code fails, explain the error first, then fix
   - Explain any new concept in one short paragraph
   - If a request conflicts with this file, tell me instead of guessing