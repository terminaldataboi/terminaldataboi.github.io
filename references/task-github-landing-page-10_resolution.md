# task-github-landing-page-10 — Resolution: fix undefined --accent-tan (CTA invisible in light theme)

**Task:** `task-github-landing-page-10` (Landing page: fix undefined --accent-tan)
**Source:** audit addendum A1 in `references/code_audit_2026-12-10.md` (found during -03 verification)
**Completed:** 2026-12-10 · executor: agent · status: completed

## Summary

`--accent-tan` was referenced in 7 declarations (2 in `cta.css`, 5 in `cards.css`) but never defined
in any commit — broken since `e049ba9` (2026-11-22). In the light (default) theme the second
`.cta-box` rule's gradient was invalid at computed-value time, resetting the background to
transparent while `color: var(--bg-canvas)` remained: cream text on cream page (contrast 1.0) —
the consultation heading + paragraph were invisible to default-theme visitors. Dark mode worked by
accident (`body.dark-mode .cta-box` higher specificity). Owner ruling 2026-12-10: **option (a)** —
define `--accent-tan` (light `#F5CB61` / dark `#B8A070`, per `scripts/config.js` PALETTE) and
retire the conflicting gradient rule; the CTA keeps its established dark-card aesthetic in both
themes. The AC1 programmatic check also surfaced one more pre-existing undefined var
(`--radius-md`), fixed in the same pass (see Changes §3).

## Owner ruling (recorded before implementation)

> (a) — define var + retire conflicting rule

Rationale presented to owner: the second `.cta-box` rule is an unfinished redesign artifact added
in `e049ba9` that has never rendered correctly in the light theme; retiring it restores the
pre-artifact structure (verified via `git show e049ba9 -- styles/cta.css`: the rule + its
`::before` scanline overlay were appended in that commit). Minimal regression surface; dark mode
visually unchanged; cards.css consumers get their intended tan back either way. Option (b)
(restyle CTA for the tan gradient) deferred as a deliberate redesign task if a tan focal moment
is ever wanted.

## Changes

### 1 — `--accent-tan` defined (AC1)

- `styles/variables.css`: `--accent-tan: #F5CB61;` in `:root` (light), `--accent-tan: #B8A070;`
  in `body.dark-mode`. Values match `scripts/config.js` PALETTE (`light.tan` / `dark.tan`) and
  mirror the existing `--earth-brown` / `--slate-dark` values.

### 2 — conflicting `.cta-box` rule retired (AC2)

- `styles/cta.css`: removed the second `.cta-box` rule (gradient + tan border, lines 38–48) and
  its `::before` scanline overlay (lines 50–66) — both `e049ba9` artifacts, removed as a unit.
  The established first rule (`background-color: var(--ink-black)`, `color: var(--bg-canvas)`,
  earth-brown left border) and the `body.dark-mode` override are untouched.
- Cache-bust: `index.html` + `arsenal.html` `main.css?v=7` → `?v=8` (variables.css + cta.css
  changed; both are in the `main.css` `@import` chain). `arsenal.css?v=7` untouched (unchanged).

### 3 — incidental: `--radius-md` defined (AC1 scope)

The AC1 programmatic check ("zero references to undefined CSS vars remain") flagged
`--radius-md` — referenced in `cards.css:101` (`.faq-item`) and `cards.css:159`
(`.pricing-card`) but never defined in any commit (pre-existing, same defect class as A1).
Defined once in `:root` Layout section as `3px`, matching the site-wide hard-coded
`border-radius: 3px` convention (buttons, CTA, contact form, back-to-top, header, effects) and
the theme-independent-token placement convention (spacing/fonts/transitions live once in `:root`).
Effect: FAQ items + pricing cards regain their intended rounded corners (previously computed to
`0` via invalid-at-computed-value-time → unset).

## Verification

Self-contained Playwright harness (`http.server` subprocess on fresh port 8741, byte-identity
probe of served vs repo copies of `variables.css` / `cta.css` / `index.html`, then headless
Chromium) — **25/25 checks passed**:

- **AC1** — programmatic scan of all 16 `styles/*.css` files + both HTML pages: 32 distinct
  `var(--…)` references, all defined; zero undefined references remain. `--accent-tan` present
  with both values.
- **AC2 (light)** — `#consultation` computed `background-color: rgb(7, 25, 7)` (dark card),
  `background-image: none` (no residual gradient), h2 + paragraph `rgb(251, 250, 245)` on it →
  **17.5:1** contrast (AA needs 4.5:1).
- **AC2 (dark)** — `.cta-box` unchanged from pre-task behavior: cream card `rgb(251, 250, 245)`,
  text `rgb(13, 13, 13)` → **18.6:1**.
- **AC3** — cards.css consumers render intended tan: light `.pricing-price` / `.pricing-badge`
  bg / `.pricing-card.featured` border / FAQ `summary::after` all `rgb(245, 203, 97)`; dark
  price + badge `rgb(184, 160, 112)`. `.pricing-card` border-radius computed `3px` (§3 fix).
  Visual confirmation: section screenshots (light CTA, dark CTA, pricing grid) inspected —
  dark card with legible cream text (light), cream card with dark text (dark), tan featured
  border + MOST POPULAR badge + tan prices + rounded corners (pricing).
- **AC4** — zero console errors and zero page errors on index.html in both themes; arsenal.html
  loads clean (shared CSS touched).

## Acceptance criteria

| # | Criterion | Status |
|---|-----------|--------|
| 1 | `--accent-tan` defined in variables.css with light + dark values; zero undefined CSS var refs remain | ✅ (also fixed pre-existing `--radius-md`) |
| 2 | Consultation CTA heading + paragraph meet WCAG AA in BOTH themes (runtime computed-style) | ✅ 17.5:1 light / 18.6:1 dark |
| 3 | No visual regressions: cards.css consumers render intended tan; dark-mode CTA unchanged or improved | ✅ (computed + screenshot-verified; dark CTA byte-identical behavior) |
| 4 | Zero console errors after changes | ✅ (index both themes + arsenal) |

## Impact assessment

- Light-theme visitors: consultation section goes from invisible (contrast 1.0) to the intended
  dark-card treatment. FAQ +/− icons, featured pricing border/glow, MOST POPULAR badge, and
  price colors render as designed in both themes (they were broken in both before — an undefined
  var is theme-agnostic).
- Dark-theme visitors: no change to the CTA (specificity winner was already `body.dark-mode`);
  tan accents now appear where they were silently missing.
- No JS touched; no behavior change beyond CSS. Cache-bust bumped so returning visitors pick up
  the fix.

## Notes / follow-ups

- **FINDING (pre-existing, flagged for owner disposition — not fixed here):** the contact-form
  fallback line ("Mail app didn't open? Write us directly:", `index.html:238`,
  `[data-i18n="cfFallback"]`) has no color rule and inherits `.cta-box { color: var(--bg-canvas) }`
  because task -03 placed the form inside the CTA section. Computed evidence: light theme
  `rgb(251, 250, 245)` on the white form card (`--surface-card: #FFFFFF`) ≈ **1.04:1 —
  effectively invisible**; dark theme `rgb(13, 13, 13)` on slate `rgb(57, 73, 94)` ≈ **2.1:1 —
  below AA**. Not a regression from this task (the inherited color rule predates it and was not
  touched). Candidate fix when dispositioned: explicit `.contact-fallback { color: var(--ink-black); }`
  (the inverted palette makes `--ink-black` dark-on-light / light-on-dark automatically) — owner
  to confirm before registration.
- Basket divergence note: this entry is archived with `basket: "current"` (it went through a
  recorded work-start flip, per the close template's keep-on-flip rule); the eight completed
  series siblings all carry `"next"` because they never went through a work-start flip. Flagged
  for owner veto.
- Commit made locally; NOT pushed (owner trigger only).