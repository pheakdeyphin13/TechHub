# Stitch design reference

These files are the visual prototype for **Feed** and **Hackathons**.

They are **not production code**. The final app uses Next.js App Router,
TypeScript, Tailwind CSS, and shadcn/ui in `src/`.

## Preview

Open `index.html` directly, or serve the folder locally:

```bash
python -m http.server 8765 --directory designs/stitch
```

Then open `http://127.0.0.1:8765/index.html`.

## What is demonstrated

- Mobile-first layouts with light/dark theme support
- Primary left sidebar on desktop (Feed, Hackathons, Saved, About)
- Feed category dropdown + live search (no AI/Programming navigation bar)
- Hackathons status, format, cost, and search filters
- English + Khmer typography using Inter and Noto Sans Khmer
- Empty states and review-friendly messaging

Fields and actions follow `PRD.md`, `RULES.md`, and
`supabase/migrations/001_init.sql`. Features not in the schema or PRD (upvotes,
notifications, applicant counts, verified badges, trending topics, and team-size
tags) were removed from the prototype.

Tailwind Play CDN is used only so these mockups open as plain HTML files.
