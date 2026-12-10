# task-github-landing-page-07 — Resolution: accessibility pass (reduced motion + ARIA)

**Task:** `task-github-landing-page-07` (Landing page: accessibility pass — reduced motion + ARIA)
**Source:** audit findings M2 + L6 in `references/code_audit_2026-12-10.md`
**Completed:** 2026-12-10 · executor: agent · status: completed

## Summary

Closed the two accessibility gaps the code audit found:

- **M2 — no `prefers-reduced-motion` support.** Zero matches across all CSS; boot animation (~2.5 s), glitch
  filter, particle canvas, and scanline overlay all ran unconditionally.
- **L6 — minor a11y polish.** Toggle buttons lacked `aria-pressed`; no skip-link.

## Changes

### Motion gating (M2)

Single source of truth in `scripts/config.js`:

- `prefersReducedMotion()` — live `matchMedia('(prefers-reduced-motion: reduce)')` read.
- `onMotionPreferenceChange(cb)` — subscription for persistent loops (guarded `addEventListener` with
  legacy `addListener` fallback).

Call sites:

- `scripts/boot-sequence.js` — `playBootSequence()` takes a reduced-motion branch that renders the finished
  logo statically: every part at opacity 1 with `transition: none`, no CRT beam, solid cursor
  (`cursor-blink` class removed), telemetry straight to `TERMINAL.OS // ONLINE — BOISE, ID`, `onReady`
  fired. `triggerGlitch()` no-ops entirely (glitch is pure motion — no flash rendered).
- `scripts/ambient-canvas.js` — split pure `renderFrame()` from the rAF `step()` loop. Reduced motion draws
  ONE static frame (positions never advance); the loop (re)starts only if the preference changes back
  mid-session (single decision point `applyMotionPreference()`, cancels any live loop first).
- `scripts/interactions.js` — back-to-top uses `behavior: "auto"` under reduced motion. Scanlines default
  OFF under reduced motion (`scanlinesEnabled = !prefersReducedMotion()`); the toggle remains functional as
  an explicit opt-in.
- `styles/accessibility.css` (NEW, imported last via `styles/main.css`) —
  `@media (prefers-reduced-motion: reduce)` blanket neutralizer (`animation-duration/iteration-count`,
  `transition-duration`, `scroll-behavior` on `*` with `!important`) plus explicit `animation: none` for
  `.animate-beam`, `.cursor-blink`, `.glitch-active`.

Because `prefersReducedMotion()` is read live at each call site, a mid-session OS preference change is
honored by the next boot/glitch/scroll; the particle loop subscribes explicitly.

### ARIA + skip link (L6)

- `aria-pressed` on all three toggles, both pages (`index.html`, `arsenal.html`):
  - `#btn-theme` — pressed = dark mode active.
  - `#btn-scanlines` — pressed = scanlines on (JS syncs initial state, so reduced-motion default-off is
    reflected; static HTML default stays `true` for the no-JS baseline).
  - `#btn-audience` — pressed = B2B mode active; set in `swapCopy()` so init, toggle, and hashchange all
    stay in sync (also initialized at wiring from `getMode()`).
- Skip-link: `<a class="skip-link" href="#main-content">Skip to main content</a>` as first child of `<body>`
  on both pages; hero `<section>` carries `id="main-content" tabindex="-1"`. Styled in
  `styles/accessibility.css`: `position: fixed`, off-screen (`left: -9999px`) until `:focus`, themed from
  existing vars (ink-black canvas, mono font, earth-brown edge). `#main-content:focus { outline: none }`
  (focus is announced by screen readers; no ring on the section).
- `index.html` cache-bust bumped `main.css?v=5 → ?v=6`. `arsenal.html` main.css left unversioned —
  cache-bust unification across pages is task `-09` scope, not this task's.

## Acceptance criteria

| # | Criterion | Status |
|---|-----------|--------|
| 1 | Reduced-motion users get static logo, no particle loop, no glitch (browser emulation verified) | ✅ |
| 2 | Toggle buttons expose aria-pressed reflecting state | ✅ |
| 3 | Keyboard users can skip to main content | ✅ |
| 4 | Zero console errors after changes | ✅ |

## Verification

Playwright (headless Chromium), local server, **both pages × both motion modes**
(`reduced_motion="reduce"` vs `"no-preference"` context emulation) — **84/84 checks, zero failures**:

- **RM:** media emulation confirmed active; boot completes to READY telemetry in <700 ms (vs 2550 ms
  `readyDelay`); all 124 logo parts opacity 1; cursor solid, no blink class; no `animate-beam`; canvas
  `toDataURL()` buffer identical across 450 ms (loop stopped) AND non-blank (static frame drawn); card
  click produces no SVG filter / `glitch-active`; scanlines default off (`aria-pressed=false`, overlay
  hidden, label "Scanlines: Off") and opt-in toggle works; body `transitionDuration` computes to 1e-05 s
  (CSS blanket rule active).
- **NM regression:** boot animates (80 parts hidden early, full sequence to READY), cursor blink preserved,
  particle buffer changes across 450 ms, glitch fires on click (`filter=url(#crt-glitch-filter)`),
  scanlines default on, back-to-top reveals + returns to top, mailto B2B subject swap intact
  (`-03`/`-06` regression), `scripts/parity-check.mjs` green (53 index + 66 arsenal keys).
- **Both modes:** all three toggles carry `aria-pressed`; theme click flips it with dark-mode and resets;
  audience click flips it with label B2B + headline swap; skip-link is first Tab stop, visible on focus,
  Enter moves focus to `#main-content`; zero console/page errors in all 4 runs.
- `node --check` clean on all five touched JS files.

**Harness note (not a site defect):** under reduced-motion emulation, Chromium's `:focus` style recalc can
lag the Tab keypress by ~60 ms — a same-tick `getBoundingClientRect()` probe occasionally reads the
pre-focus position. Confirmed via timing trials (settles to `left: 12px` within 60 ms, 4/4) and CDP
matched-rule inspection (`.skip-link:focus` matches and applies in both modes). The harness waits one beat
after Tab before probing.

## Judgment calls (flagged for owner veto)

1. **Scanline overlay gating approach.** The overlay is a static gradient (no animation), so the audit's
   "runs unconditionally" is about presence, not motion. Gated by defaulting the toggle OFF under reduced
   motion (CSS-forced hiding would have broken the opt-in toggle). Reversible one-liner if the owner prefers
   the overlay left on.
2. **Audience `aria-pressed` semantics.** Button label shows the current mode (B2C/B2B); pressed = B2B
   active. Alternative (pressed = B2C) is equally defensible — flip is one string comparison.
3. **Kept pointer-driven motion.** Logo-card 3D tilt and hover lifts stay (they follow the user's pointer,
   not autonomous); the blanket rule neutralizes their transitions under reduced motion.
4. **Cursor blink removed under RM** (solid cursor) rather than kept-static-with-blink-class.

## Impact

- No behavior change for visitors without the motion preference — full NM regression suite green.
- No new dependencies; zero console errors; i18n parity untouched.
- Files changed: `index.html`, `arsenal.html`, `scripts/config.js`, `scripts/boot-sequence.js`,
  `scripts/ambient-canvas.js`, `scripts/interactions.js`, `styles/accessibility.css` (new),
  `styles/main.css`, `TASKS.md`.
