# Git Cheat Sheet — Khmer Tech Hub

## The model (one sentence)
**main is the showcase; branches are the workshop.** Nobody edits main directly — work happens on a branch and merges back when finished.

## Daily workflow (memorize these 6)

```bash
git checkout main                        # 1. start from the official version
git checkout -b feature/my-thing         # 2. create your workshop branch
#    ... edit files, test ...
git add .                                # 3. stage your changes
git commit -m "Describe WHAT and WHY"    # 4. snapshot
git push -u origin feature/my-thing      # 5. upload branch to GitHub
#    6. open a Pull Request on GitHub → partner reviews → merge button
```

## After merging on GitHub

```bash
git checkout main
git pull                                 # download the merged result
git branch -d feature/my-thing           # delete the finished branch
```

## Naming branches

`type/short-description` — e.g. `fix/search-empty-state`, `feature/admin-form`, `feature/feed-page`

## Rules for our team

1. Never commit directly on main.
2. One branch = one feature or one fix. Small and short-lived (hours, not days).
3. Before starting: say out loud which shared files you'll touch.
4. Pull main into your branch before finishing (`git merge main` on your branch).
5. After both merge: the other person retests the site on a phone.

## When things go wrong

```bash
git merge --abort                        # cancel a conflicted merge, back to safety
git checkout main                        # abandon a broken branch entirely
git checkout main && git pull            # "give me the last known-good version"
git log --oneline --graph --all          # see the whole picture
git status                               # what is staged / conflicted right now?
```

## Merge conflict (not scary)

Conflict markers in the file:
```
<<<<<<< HEAD      ← what main has
=======
>>>>>>> branch    ← what the incoming branch has
```
Resolve = edit the file to what you want, DELETE the marker lines, then:
`git add <file>` → `git commit`. That's it — you've resolved a conflict.

If two AI fixes in a row fail: `git checkout main` and rethink. Reverting beats stacking patches.

## Fixing rules (from our workflow)
- One person edits during a bug fix; the other reviews each AI change
- Apply AI fixes one change at a time, retest after each
- Refactors (renaming/moving files) get their OWN branch — never inside a fix
