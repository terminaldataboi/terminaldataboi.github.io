# task-github-landing-page-01 — Resolution: push 3 pending commits (deploy live site)

**Date:** 2026-12-10
**Task:** `task-github-landing-page-01` (Landing page: push 3 pending commits / deploy live site)
**Status:** ✅ Completed — pushed by owner, verified by agent

## Task summary

`main` was 3 commits ahead of `origin/main` (verified 2026-12-10 before any action):

| Commit | Content |
|--------|---------|
| `39180c5` | chore: add .gitignore, README.md, remove .DS_Store |
| `e049ba9` | feat: execute 2026-11-22 refinement plan (mailto wiring, comparison row, FAQ, pricing, responsive, polish) |
| `4020e83` | docs: append execution debrief to the refinements plan |

GitHub Pages deploys on push to `main`, so the live site (terminaldataboi.github.io) was missing every 2026-11-22 refinement until this push.

## What happened

Commands were handed to the owner (`cd /vault/20_Terminal_Data/Projects/Github_Landing_Page && git push origin main`). The owner executed the push from the host repo at **15:27 MST** — evidence: `origin/main` reflog entry `4020e83 ... 2026-12-10 08:27:07 -0700: update by push`.

## Verification (agent, 2026-12-10)

- `git rev-parse origin/main` → `4020e832289703403ebf89879c756d923bdad883` ✅
- Fast-forward push only (reflog shows a normal `update by push`, no force/history rewrite) ✅
- Live site `https://terminaldataboi.github.io/` → HTTP 200; "Frequently Asked Questions" + "Simple, Transparent Pricing" sections present ✅
- Live site `.../arsenal.html` → HTTP 200; "Support & Care" comparison row present ✅

## Acceptance criteria

| # | Criterion | Status |
|---|-----------|--------|
| 1 | origin/main contains e049ba9 + 4020e83 + 39180c5 | ✅ (rev-parse + reflog) |
| 2 | Live site serves the updated pages | ✅ (FAQ/pricing/comparison row verified live) — note: the mailto *target* was changed by a later owner ruling; see follow-up |
| 3 | Fast-forward push only | ✅ |

## Follow-up (outside this task's scope)

Owner ruling 2026-12-10: **`terminal.data.boi@gmail.com`** is the mailto address (replaces `hello@terminaldata.idaho`). Applied in commit **`a13e01c`** (config.js `ctaMailto` b2b/b2c; interactions.js `swapCopy()` placeholder fix; arsenal.html fallback href). That fix also corrected a live bug: `swapCopy()` had been overwriting the config-driven href with the `YOUR_EMAIL@DOMAIN.COM` placeholder on **both pages** since `e049ba9` — the 2026-11-22 debrief's "mailto wired" claim was wrong at runtime.

**`a13e01c` is committed locally but NOT pushed** — the live site still serves the old address/placeholder until the owner says push.

## Related records

- Registry: entry archived to `registry_archive.json` 2026-12-10; ledger `complete` entry appended
- `task-github-landing-page-03` description updated to the new address (ledger `update` entry)
- Historical plan (left untouched as a record): `.hermes/plans/2026-11-22_063000-landing-page-refinements.md`