# Terminal Data — Landing Page Tasks

Persistent source of truth for the landing-page work stream. Synced with the registry at
`/vault/20_Terminal_Data/Tasks/registry.json` (series `task-github-landing-page` + `-01`…`-10`).
Last reconciled: 2026-12-10 (task-github-landing-page-05).

## Open items (registry-mapped)

| Registry task | Item | State |
|---|---|---|
| `task-github-landing-page-04` | Pricing details refinement — replace boilerplate tiers (Starter $149 / Family Archive $349 / Legacy Vault Custom) with owner-supplied pricing/tiers/copy, both b2c + b2b modes | **PARKED** — requires owner-supplied content (searched repo/plans/references 2026-12-10: none exists). Owner held 2026-12-10: "hold off on the pricing for now". Do not start without owner content. |
| `task-github-landing-page-11` | Split pricing matrix into B2B & B2C variants — distinct products/values per audience mode, wired to the audience toggle | **OPEN** — registered 2026-12-10 per owner direction; content owner-supplied (same gate as `-04`); structural split vs content refinement land together. |
| `task-github-landing-page-12` | Remove Scanlines + Replay buttons from UI (both pages) — overlay effect stays; orphaned `-09` persistence helpers dispositioned at implementation | **OPEN** — registered 2026-12-10 per owner direction (task 2 of new-task batch). |
| `task-github-landing-page-13` | Add specialist icons to the Arsenal instrument matrix — existing brand icons (`References/BRAND_GUIDE/PNG/`, all 8 tools) → web-optimized assets; **owner SVG delivery preferred** (offered 2026-12-10) | **OPEN** — registered + corrected 2026-12-10 per owner direction (task 3 of new-task batch). |

No other open work items — the remaining series tasks (-01, -02, -03, -05…-10) are completed (see Status below).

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
| `task-github-landing-page-11` | Split pricing matrix into B2B & B2C variants | unprocessed — open | — | registered 2026-12-10; owner content gate (ties to `-04`) |
| `task-github-landing-page-12` | Remove Scanlines + Replay buttons (both pages) | unprocessed — open | — | registered 2026-12-10; overlay effect stays |
| `task-github-landing-page-13` | Add specialist icons to Arsenal instrument matrix | unprocessed — open | — | registered + corrected 2026-12-10; brand PNGs exist; owner SVG preferred |

Parent: `task-github-landing-page` (active — closes when `-04`/`-11`/`-12`/`-13` resolve or are ruled out).
Resolution docs: `references/task-github-landing-page-{01,05,07,08,09,10}_resolution.md`.