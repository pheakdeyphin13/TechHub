# AI assistant context

Read these files before doing any work:

1. **RULES.md** — hard rules: stack, security, workflow. Never violate.
2. **PRD.md** — what we are building. Never invent features that are not in it.
3. **TASKS.md** — build ONLY the current phase's tasks, in order.
4. **supabase/migrations/** — the database schema; `001_init.sql` is already applied.
   Never edit applied migrations or modify the DB without a new numbered migration file.

Working agreement is in RULES.md: one feature per response, explain errors
before fixing, explain new concepts in one short paragraph, and flag conflicts
with the docs instead of guessing.
