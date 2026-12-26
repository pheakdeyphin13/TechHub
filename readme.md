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

   ## DATA MODEL
   - profiles (id, username, role: student/admin)
   - posts (bilingual: title_en/kh, summary_en/kh, category, source_url, status)
   - hackathons (name, organiser, deadline, prize, eligibility, location, status)
   - sources (where the AI pipeline looks), drafts (AI output pending review),
     saved_items (member bookmarks), pipeline_runs (run log)

   ## OUT OF SCOPE (do not build)
   Comments, chat, mobile app, AI chatbot, user-written posts, auto-publishing.

   ## HOW TO WORK WITH ME
   - One feature per response — never generate multiple features at once
   - If code fails, explain the error first, then fix
   - Explain any new concept in one short paragraph
   - If a request conflicts with this file, tell me instead of guessing