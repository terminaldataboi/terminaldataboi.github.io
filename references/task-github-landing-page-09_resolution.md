# task-github-landing-page-09 — Resolution: code hygiene sweep

**Task:** `task-github-landing-page-09` (Landing page: code hygiene sweep)
**Source:** audit findings L1–L5, L7 + M4 in `references/code_audit_2026-12-10.md`
**Completed:** 2026-12-10 · executor: agent · status: completed

## Summary

Closed the hygiene sweep from the 2026-12-10 code audit: deleted the dead font asset, unified
CSS cache-busting across both pages, guarded all storage access (the M4 crash vector), persisted
theme/scanline preferences across reloads, consolidated the triplicated mailto dictionaries into
one source of truth (the duplication pattern that let bug H1 hide), and cleaned four of the five
L7 code smells. L2 (`_dev_BRAND_GUIDE/` disposition) is explicitly out of scope — awaiting owner
ruling; the particle-palette L7 item is deferred as a visual judgment (see Notes).

## Changes

### L1 — dead asset removed

- `styles/UpheavalPro.woff2` (43,432 bytes) deleted via `git rm`. Pre-delete grep: zero references
  in `styles/`, `scripts/`, or either HTML page. The other three self-hosted fonts
  (8-BIT-WONDER, Perfect_DOS_VGA_437, nokiafc22) ARE referenced by `@font-face` in
  `styles/variables.css` and were kept. The `_dev_BRAND_GUIDE/Fonts/` copy of UpheavalPro is
  untouched — that tree is L2 owner-ruling territory.

### L3 — cache-busting unified

- `index.html`: `main.css?v=6` → `?v=7` (base.css/header.css changed this task — bump required by
  the project cache-bust rule).
- `arsenal.html`: `main.css` + `arsenal.css` (both unversioned) → `?v=7`.
- Both pages now load every stylesheet with identical version query params; no page can serve
  stale CSS while the other serves fresh.

### M4 — storage guards

- `scripts/config.js`: new `storageGet(area, key)` / `storageSet(area, key, value)` helpers —
  try/catch around `window[area]` property access AND the method call; they degrade silently
  (null / false) in strict privacy contexts (Safari private browsing historically throws on
  setItem) instead of killing the audience toggle with an uncaught error.
- `setMode` / `loadSavedMode` now route through the helpers; the key constant
  `AUDIENCE_STORAGE_KEY = "terminal-audience"audience"` matches the pre-existing key (session continuity preserved).

### L5 — theme + scanlines persistence

- `scripts/config.js`: `loadSavedTheme`/`saveTheme` (key `terminal-theme`, values `dark`/`light`)
  and `loadSavedScanlines`/`saveScanlines` (key `terminal-scanlines`, values `on`/`off`) —
  localStorage, because theme/scanlines are standing preferences (audience mode stays
  sessionStorage + hash: it is a per-session context).
- `scripts/interactions.js`: on init the saved theme is applied before wiring (body class, button
  label, aria-pressed, `applyThemeColors()`); a saved scanlines pref overrides the reduced-motion
  default when present (explicit user choice wins; the toggle remains functional either way);
  both toggles persist on every change.

### L4 — mailto single source of truth

- `scripts/config.js`: `MAILTO_SUBJECTS` (b2b/b2c) + `buildMailto(mode)` composed from
  `CONTACT_EMAIL` (owner ruling 2026-12-10 address).
- Retired: `COPY.mailtoSubject`, `COPY.ctaMailto`, `ARSENAL_COPY.arsenalCtaMailtoSubject` —
  verified all three carried identical subject strings on both pages before removal.
- `scripts/interactions.js`: `swapCopy()` sets the `#mailto-link` href via `buildMailto(mode)`
  (one path for both pages). The redundant init-time href-wiring block was removed — that second
  path was exactly how H1 (placeholder address surviving the toggle) hid.
- `arsenal.html`: hardcoded `mailto:...?subject=...` fallback href → `#` (matches index.html's
  pattern; JS is the single source; the site already requires JS for boot/copy-swap).
- `scripts/parity-check.mjs`: the three retired keys removed from the `JS_CONSUMED` exemption set.

### L7 — code smells (4 of 5 done; 1 deferred)

- `styles/base.css`: `!important` removed from body `font-family` (computed style verified
  unchanged: Perfect_DOS_VGA_437 first family).
- `arsenal.html`: the codebase's only inline `style` attribute → `.top-bar-left` class in
  `styles/header.css` (computed flex / center / 12px gap verified).
- `index.html`: misleading `<!-- Free Consultation CTA -->` comment above the FAQ section →
  `<!-- FAQ -->` (the real CTA comment stays on the consultation section).
- `scripts/boot-sequence.js`: `triggerGlitch` raw `setTimeout`s → tracked `schedule()` timers, and
  new `resetGlitchState()` runs at boot start so a replay that cancels an in-flight glitch's
  timers cannot leave the SVG filter / `glitch-active` class / dx offsets stuck.
- **Deferred (owner judgment):** particle palette hardcoded to the light theme in dark mode — the
  audit itself hedged "(possibly intentional)"; changing dark-mode particle colors is a visual
  design call, flagged here rather than changed silently.

## Verification

Playwright + headless Chromium, self-contained server (fresh port, subprocess, byte-identity
probes before any test): **47/47 checks green** across four browser contexts.

- **Byte identity:** served index.html / main.css?v=7 / arsenal.css?v=7 == repo copies;
  `styles/UpheavalPro.woff2` serves 404.
- **AC1:** dead asset gone, zero references remain; other fonts' references intact.
- **AC2:** both pages' stylesheets all carry `?v=7`.
- **AC3 (M4):** context B — `sessionStorage` property access throwing: page boots clean, audience
  toggle wired, swaps copy + href + hash, zero errors; reload restores via hash. Context C — ALL
  storage blocked: every toggle still functional in-memory, zero errors.
- **AC4 (L5):** theme + scanlines persist across reload AND carry cross-page (index → arsenal);
  theme button/aria reflect restored state. Reduced-motion regression (-07) intact: static boot,
  glitch suppressed, scanlines default off; an explicit saved `on` pref overrides the default.
- **AC5 (L4):** mailto href equals `buildMailto(mode)` on both pages pre/post toggle; builder
  output matches the retired `ctaMailto` strings verbatim (byte-compared); zero console/page
  errors in every context.
- **L7:** glitch engages then fully resets; mid-glitch replay leaves no stuck state; body font
  family unchanged; `.top-bar-left` layout intact; FAQ comment fixed in served HTML.
- `node scripts/parity-check.mjs` green (53 index + 66 arsenal keys); `node --check` clean on all
  eight scripts.

## Acceptance criteria

| # | Criterion | Status |
|---|-----------|--------|
| 1 | No unreferenced font/asset files remain in the repo | ✅ (L1 scope — `_dev_BRAND_GUIDE/` excluded pending L2 owner ruling) |
| 2 | Consistent CSS versioning on both pages | ✅ |
| 3 | Audience toggle survives sessionStorage-blocked contexts (verified) | ✅ (contexts B + C) |
| 4 | Theme/scanline state persists across reload | ✅ (reload + cross-page) |
| 5 | Single source of truth for mailto URL/subject; zero console errors | ✅ |

## Notes / follow-ups

- **L2** (`_dev_BRAND_GUIDE/` tracked in the public repo, 772 KB) still awaits owner ruling —
  explicitly out of scope here.
- **Particle palette** theme-following deferred (visual judgment — see L7 above).
- `references/` docs (this file, siblings, the audit) are untracked in the repo — consistent with
  prior tasks' pattern; owner may want them committed or gitignored.
- Unpushed commits accumulate across tasks — owner's one-word push trigger applies (see
  landing-page-workflow skill).