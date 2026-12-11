# Terminal Data — Landing Page Tasks

Persistent source of truth for the landing-page work stream. Synced with the registry at
`/vault/20_Terminal_Data/Tasks/registry.json` (series `task-github-landing-page` + `-01`…`-13`).
Last reconciled: 2026-12-10 (-11 parked; -12, -13 completed + post-close amendments `ddcb5f2`).

## Open items (registry-mapped)

| Registry task | Item | State |
|---|---|---|
| `task-github-landing-page-04` | Pricing details refinement — replace boilerplate tiers (Starter $149 / Family Archive $349 / Legacy Vault Custom) with owner-supplied pricing/tiers/copy, both b2c + b2b modes | **PARKED** — requires owner-supplied content (searched repo/plans/references 2026-12-10: none exists). Owner held 2026-12-10: "hold off on the pricing for now". Do not start without owner content. |
| `task-github-landing-page-11` | Split pricing matrix into B2B & B2C variants — distinct products/values per audience mode, wired to the audience toggle | **PARKED** — 2026-12-10 owner ruling (prose; clarify form timed out): parked alongside `-04`; no owner-supplied per-mode pricing content exists. Unblocks only on owner-supplied b2c/b2b tier content. `-12` takes its place in the queue. |

No other open work items — the remaining series tasks (-01, -02, -03, -05…-10, -12, -13) are completed (see Status below).

## On hold (indefinite)

- **Testimonials section** — on hold indefinitely per owner executive override
  (2026-11-22 refinements plan, "Executive Override" section; debrief records it as skipped,
  no changes made). Not a registered task — do not build without a new owner ruling.

## Shipped — 2026-11-22 refinements plan

Debrief: `.hermes/plans/2026-11-22_063000-landing-page-refinements.md` · commit `e049ba9`:

- **mailto placeholder fixed** — CTA mailto wired through `config.js` COPY (mode-aware). Later
  corrected to the real address `terminal.data.boi@gmail.com` per owner ruling (`a13e01c`).
- **Comparison matrix** — "Support & Care" row added to `arsenal.html` (now 5 rows).
- **FAQ section** — 5 collapsible `<details>` items, CRT-styled `+`/`−` indicators.
- **Pricing section** — 3 tiers, middle card featured with MOST POPULAR badge. Prices are
  boilerplate; refinement is parked task `-04`.
- **Responsive system** — 820px (tablet) + 480px (mobile) breakpoints replaced the single
  820px one.
- **Visual polish** — hover lift + CRT glow on cards and pricing cards.
- Testimonials — skipped per owner override (see On hold above).

Correction note: the 11-22 "polish" also shipped a CTA gradient that was broken from birth
(never-defined `--accent-tan` → consultation CTA invisible in the light theme). Fixed by
task `-10` (2026-12-10, owner ruling): the gradient rule was retired and the CTA keeps its
established dark-card treatment in both themes.

## Status (full series — matches registry as of 2026-12-10)

| Registry task | Item | Status | Completed | Commit / note |
|---|---|---|---|---|
| `task-github-landing-page-01` | Push pending commits — deploy live site | completed | 2026-12-10 | owner pushed `4020e83`; live site verified |
| `task-github-landing-page-02` | Back-to-top link (both pages) | completed | 2026-12-10 | `8c2e624` |
| `task-github-landing-page-03` | Contact form — JS-composed mailto | completed | 2026-12-10 | `cfe1f0c`; owner ruled mechanism (b) |
| `task-github-landing-page-04` | Pricing details refinement (owner content) | unprocessed — parked | — | awaiting owner pricing content |
| `task-github-landing-page-05` | Refresh stale TASKS.md | completed | 2026-12-10 | this rewrite |
| `task-github-landing-page-06` | i18n parity pass — wire dead B2B copy | completed | 2026-12-10 | `7a95cb5` |
| `task-github-landing-page-07` | Accessibility pass — reduced motion + ARIA + skip-link | completed | 2026-12-10 | `81499bc` |
| `task-github-landing-page-08` | Open Graph / social meta tags + og-image | completed | 2026-12-10 | `adafaca` |
| `task-github-landing-page-09` | Code hygiene sweep | completed | 2026-12-10 | `bcdd914` |
| `task-github-landing-page-10` | Fix undefined `--accent-tan` (CTA invisible, light theme) | completed | 2026-12-10 | `320a07c` |
| `task-github-landing-page-11` | Split pricing matrix into B2B & B2C variants | unprocessed — parked | — | PARKED 2026-12-10 per owner ruling; ties to `-04` content gate |
| `task-github-landing-page-12` | Remove Scanlines + Replay buttons (both pages) | completed | 2026-12-10 | `7f61766`; AMENDED `ddcb5f2`: scanlines OFF by default, no toggle; not pushed |
| `task-github-landing-page-13` | Add specialist icons to Arsenal instrument matrix | completed | 2026-12-10 | `9cb85b2`; AMENDED `ddcb5f2`: icons overlay slate directly (plate removed); not pushed |

Parent: `task-github-landing-page` (active — closes when `-04`/`-11` resolve or are ruled out).
Resolution docs: `references/task-github-landing-page-{01,05,07,08,09,10,12,13}_resolution.md`.

## Ad-hoc — owner-led copy review (2026-12-11)

Section-by-section copy review of both pages, owner-directed; no registry task. Rulings logged in
`references/copy_review_2026-12-11.md` (untracked per references convention). Commit: see git log
("copy review 2026-12-11").

- **Top bar (both pages):** theme button `Dark CRT`/`Light Studio` → `Dark Mode`/`Light Mode`; audience
  toggle `B2C`/`B2B` → `Personal`/`Business`. CRT flavor strings (theme/audience toasts, boot telemetry)
  kept as-is per owner ruling ("Keep as is").
- **index FAQ:** turnaround facts updated (1-2 business days; large arrays 5+ business days); custody copy
  now "cloned data only" + work happens "at our office, or at yours" — B2C + B2B mirrors in B2B register.
- **index capabilities:** new MODULE_04 card — `Architecture Planning` / `Data Architecture Consulting`.
- **index new section:** `03 // BRING IT HOME` (B2B title: `Decouple Your Archive From Cloud Rent`) between
  FAQ and CTA; pricing label renumbered to `04` (dormant copy; section stays hidden — `-04`/`-11` gates unchanged).
- **arsenal new section:** `03 // TWO WAYS TO RUN IT` / `03 // EXECUTION MODES` — deterministic core +
  optional local AI analysis layer ("AI advises; pipeline executes; no AI operation modifies a file")
  between Instruments and Safety; safety renumbered to `04 // SAFETY PROTOCOL`.
- Hyphen-as-dash copy (`system-with`, `decades-with`, `durability-zero`) left as-is per owner
  ("Use it for now. I'll correct it if it looks bad").
- Verified: `parity-check.mjs` OK (58 + 69 keys); Playwright 36/36 assertions both pages both modes,
  zero console/page errors; em-dash render checks clean (H1s in nokiafc22, cfStatus in --mono);
  no CSS changes → no cache-bust bump.
