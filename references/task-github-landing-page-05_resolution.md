# task-github-landing-page-05 — Resolution: refresh stale TASKS.md

**Task:** `task-github-landing-page-05` (Landing page: refresh stale TASKS.md)
**Source:** registered 2026-12-10 (open-items audit); staleness last observed 2026-11-22
**Completed:** 2026-12-10 · executor: agent (owner directed; field `executor: human` kept as registered) · status: completed

## Summary

TASKS.md was stale and misleading (last truth-checked 2026-11-22): it listed FAQ + pricing as
pending intake items though both shipped in `e049ba9`, carried four generic intake categories
("Content refinement", "Visual polish", …) that mapped to no registry tasks, omitted testimonials'
indefinite on-hold status, and recorded no deploy state. Rewritten to match the 2026-11-22
execution debrief and the live registry. Owner direction 2026-12-10: "Finish -05 and make sure
the registry is accurate"; same message explicitly held pricing (-04).

## Changes

`TASKS.md` rewritten (3,906 bytes, replaces the 2026-11-22 version):

1. **Open items registry-mapped** — single open item `-04` (pricing details refinement), marked
   PARKED with the owner-hold quote ("hold off on the pricing for now", 2026-12-10) and the
   search evidence (no owner pricing content exists in repo/plans/references).
2. **On hold section** — testimonials indefinite on-hold per the 2026-11-22 plan's Executive
   Override, with "do not build without a new owner ruling".
3. **Shipped section** — the 11-22 debrief items recorded (mailto fix, comparison-matrix row,
   FAQ, pricing boilerplate, responsive system, polish) with the later mailto-address correction
   (`a13e01c`, owner ruling) noted, plus a correction note that the 11-22 CTA gradient shipped
   broken and was fixed by task `-10`.
4. **Full-series status table** — all ten child tasks `-01`…`-10` with registry-matching status,
   completion dates, and commit hashes (verified against `git log`); parent entry noted as active
   until `-04` resolves; resolution-doc pointers.
5. **Stale content retired** — the four generic intake rows and the "pending | 2026-11-22"
   statuses are gone; nothing in the file contradicts the registry.

## Verification

Programmatic consistency check (script, run after the registry close pass):

- every series task_id (`-01`…`-10`) appears in TASKS.md ✓
- status table matches registry status for every task (completed → completed; unprocessed →
  unprocessed/parked) ✓
- every commit hash cited in TASKS.md exists in `git log --all` ✓
- testimonials on-hold represented; debrief items (mailto, comparison, FAQ, pricing, responsive,
  polish) all present ✓
- cited resolution docs exist on disk ✓
- stale markers (`YOUR_EMAIL`, "pending | 2026-11-22", "Something else") absent ✓

## Acceptance criteria

| # | Criterion | Status |
|---|-----------|--------|
| 1 | Done items reflect the 2026-11-22 debrief (mailto, comparison row, FAQ, pricing, responsive, polish) | ✅ Shipped section |
| 2 | Testimonials listed as on-hold per owner override | ✅ On hold section (Executive Override cited) |
| 3 | Open items map to task-github-landing-page-01..05 | ✅ — interpreted as "map to the registered series"; series has since extended to -10, so the table covers -01…-10 and the open set (-04) is registry-mapped |
| 4 | File no longer contradicts the registry | ✅ programmatic parity check clean |

## Notes / follow-ups

- Same-session completion with a recorded work-start flip → entry archived with `basket:
  "current"` (series siblings carry `"next"` because they never flipped); same divergence as
  task `-10`, flagged for one owner ruling covering both.
- Companion registry pass this session: `-02`/`-03`/`-06` batch archive-migrated (completed in
  place earlier, per the rapid-series pattern); `-04` notes updated with the owner hold
  reaffirmation. Parent stays `active`/`next` until `-04` resolves or is ruled out.