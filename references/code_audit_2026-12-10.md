# Code Audit — Github_Landing_Page

**Date:** 2026-12-10 · **Auditor:** agent (static read of all source + live-site runtime test)
**Scope:** `index.html` (203 ln), `arsenal.html` (269 ln), 7 JS modules (~1,156 ln), 18 CSS files (~1,400 ln), repo hygiene.
**Method:** full source read; programmatic `data-i18n` ↔ dictionary key diff; live runtime test of terminaldataboi.github.io (console hooks, toggle interactions, computed hrefs) on both pages.

---

## HIGH — shipped broken, fix staged

### H1. Mailto CTA breaks on audience toggle (LIVE NOW)
`scripts/interactions.js:63` — `swapCopy()` rebuilds the mailto href with the literal `mailto:YOUR_EMAIL@DOMAIN.COM`, overwriting the config-driven href on **every** audience toggle, **both pages**. The 2026-11-22 debrief's "mailto wired" claim was wrong at runtime.
**Runtime evidence (2026-12-10, live site):** initial href `mailto:hello@terminaldata.idaho…` → after B2B toggle: `mailto:YOUR_EMAIL@DOMAIN.COM?subject=…Business%20Triage` (same on arsenal.html).
**Status:** FIXED locally in `a13e01c` (address → `terminal.data.boi@gmail.com` per owner ruling) — **committed, NOT pushed**. Live site stays broken until push.

## MEDIUM

### M1. i18n coverage gaps (verified by key diff + runtime)
- **index.html:** `faqLabel`, `faqTitle`, `pricingLabel`, `pricingTitle` used as `data-i18n` but **absent from COPY** → FAQ/pricing headers never swap (runtime: B2B mode still shows "02 // COMMON QUESTIONS"). FAQ/pricing *body* copy also has no b2b variants (B2C-flavored text in both modes).
- **arsenal.html:** comparison-matrix B2B copy **written but never wired** — `ARSENAL_COPY` carries 12 dead keys (`pillarThroughput/Integrity/Privacy/Longevity`, `saas*`, `custom*`) but matrix cells have zero `data-i18n` attributes; matrix renders identical in both modes. Row 5 (Support & Care) has no keys at all. `arsenalCtaBtn` key also unused (button text static).
- Root-cause pattern: copy dictionaries grew faster than the HTML wiring; nothing validates key parity.

### M2. No `prefers-reduced-motion` support
Zero matches across all CSS; runtime stylesheet scan confirms. Boot animation (~2.5s), glitch filter, particle canvas, and scanline overlay all run unconditionally. Accessibility gap for motion-sensitive visitors; also a battery/perf consideration on mobile.

### M3. No Open Graph / social meta tags
Neither page has `og:*` or `twitter:*` tags. The business acquisition channel is Instagram DM + email — shared links render with no preview card (no title/image/description). Cheap fix, real marketing impact.

### M4. `sessionStorage` used without try/catch
`scripts/config.js:136,146` — `setMode`/`loadSavedMode` call `sessionStorage.setItem/getItem` unguarded. In strict privacy contexts (Safari private browsing historically throws on setItem) this kills the audience toggle with an uncaught error. Wrap in try/catch or feature-detect.

## LOW

### L1. Dead asset: `styles/UpheavalPro.woff2` (43 KB)
No `@font-face` declaration, zero references anywhere (grep-verified). Tracked in git. Remove or wire up.

### L2. `_dev_BRAND_GUIDE/` tracked in the PUBLIC repo (772 KB)
Fonts (TTF+woff2), logos, color guide — committed to a public GitHub Pages repo. `_dev_concept_previews/` is gitignored; the brand guide is not. **Owner decision:** intentional (brand assets are public anyway) or should be ignored/removed?

### L3. Cache-busting inconsistency
`index.html` loads `styles/main.css?v=3`; `arsenal.html` loads `main.css` + `arsenal.css` unversioned. CSS edits can serve stale cache on one page and not the other.

### L4. Triple subject dictionaries
`COPY.mailtoSubject`, `COPY.ctaMailto`, `ARSENAL_COPY.arsenalCtaMailtoSubject` — three sources for mailto subjects/URLs, consumed by two different code paths (init wiring vs swapCopy). This duplication is exactly how H1 hid: the two paths drifted. Consolidate to one source of truth.

### L5. Theme/scanlines not persisted
Audience mode persists (sessionStorage + hash) but dark/light theme and scanlines reset on every reload. Inconsistent UX.

### L6. Minor a11y polish
Toggle buttons lack `aria-pressed`; no skip-link; logo-card click/dblclick interactions are mouse-only (decorative — acceptable); `details/summary` FAQ is keyboard-accessible ✅.

### L7. Code smells (cosmetic)
- `styles/base.css:12` — `font-family: var(--body) !important` on body.
- `arsenal.html:21` — inline `style` attribute on header div (only one in the codebase).
- `index.html:103` — comment "Free Consultation CTA" sits above the FAQ section (misleading; the real CTA is at line 176).
- `boot-sequence.js:35-45` — `triggerGlitch` uses raw `setTimeout`, untracked by `clearBootTimers()`; rapid replay can orphan a timer (harmless visual edge).
- `ambient-canvas.js` particle colors hardcoded to light palette — don't follow dark theme (possibly intentional).
- `main.css` uses 13 sequential `@import`s (render-blocking waterfall; minor at this size).

---

## Verified clean / working

- **Zero console errors** on both pages (runtime, console hooks, boot + all toggles exercised).
- Boot sequence completes (telemetry → `TERMINAL.OS // ONLINE`); theme, scanlines, audience toggles all function; mode persists across pages via sessionStorage (verified).
- **Zero third-party scripts/trackers/CDN fonts** — the "ZERO TELEMETRY · ZERO CLOUD" footer claim is factually true. Only external link: Instagram (rel=noopener ✅).
- No `console.log`/TODO/FIXME in any script.
- Fonts self-hosted woff2 with `font-display: swap`; SVG theming via `data-color-key` works in both themes.
- Structure renders correctly: 5 comparison rows, 8 instrument cards, 3 safety rules, FAQ 5 items, pricing 3 tiers.
- `lang`, viewport, meta description present on both pages; `.gitignore` covers concept previews + OS/IDE junk.

## Suggested planning inputs (not registered — owner controls scope)

1. **Push `a13e01c`** (H1) — one word from owner.
2. **i18n parity pass** (M1): add missing COPY keys + wire matrix `data-i18n` + decide row-5 copy; optionally a tiny key-parity check script.
3. **Accessibility pass** (M2 + L6): `prefers-reduced-motion` gate + aria-pressed.
4. **SEO/social pass** (M3): OG tags.
5. **Hygiene sweep** (L1–L5): delete dead font, brand-guide disposition (owner call), cache-buster unification, sessionStorage guards, theme persistence.

---

## Addendum 2026-12-10 — found during task-github-landing-page-03 verification

### A1. `--accent-tan` undefined → consultation CTA invisible in light theme (HIGH, visual)

**Root cause:** `--accent-tan` is referenced in `styles/cta.css:39-40` (`.cta-box` background gradient + border) and 5 declarations in `styles/cards.css` (card-index color, pricing feature border/shadow, MOST POPULAR badge), but is **never defined** in `variables.css` or anywhere else (grep-verified).

**Mechanism:** with the var undefined, the second `.cta-box` rule's `background: linear-gradient(...)` is invalid at computed-value time → background resets to transparent, overriding the first rule's `background-color: var(--ink-black)`. Meanwhile `color: var(--bg-canvas)` still applies → cream text on the cream page. Dark mode works by accident: `body.dark-mode .cta-box` (higher specificity) re-applies a background.

**Runtime evidence (2026-12-10, computed styles, light/default theme):** `.cta-box` background `rgba(0,0,0,0)`, background-image `none`; h2 + p color `rgb(251,250,245)`; body background `rgb(251,250,245)` → contrast ratio 1.0. The consultation section heading and paragraph — the page's primary conversion block — are invisible to every default-theme visitor.

**Age:** broken since `e049ba9` (2026-11-22). Missed by this audit because the method was static hygiene + console/runtime functional checks, not rendered-contrast analysis.

**Registered as `task-github-landing-page-10`** per owner ruling 2026-12-10. Fix requires an owner visual call: (a) define the var + retire the conflicting gradient rule (CTA becomes the dark-card aesthetic in both themes), or (b) define the var + restyle CTA text for the tan-gradient background.