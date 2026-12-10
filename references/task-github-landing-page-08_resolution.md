# task-github-landing-page-08 — Resolution: Open Graph / social meta tags

**Task:** `task-github-landing-page-08` (Landing page: Open Graph / social meta tags)
**Source:** audit finding M3 in `references/code_audit_2026-12-10.md`
**Completed:** 2026-12-10 · executor: agent · status: completed

## Summary

Closed audit finding M3: neither page carried `og:*` or `twitter:*` tags, so shared links —
the acquisition channel is Instagram DM + email — rendered with no preview card (no title,
description, or image). Added a complete Open Graph + Twitter Card block to both pages and a
generated 1200×630 OG image.

## Changes

### `og-image.png` (NEW, repo root)

- Source: `_dev_BRAND_GUIDE/Logos/Terminal_Main_Light.png` (1515×1202, RGBA **transparent** —
  a transparent logo is unreadable on dark preview themes, so it cannot be referenced raw).
- Composited onto the site's light-theme canvas `--bg-canvas: #FBFAF5` (`styles/variables.css:32`)
  as an **opaque** 1200×630 card → readable on both light and dark preview backgrounds.
- Logo scaled to 600 px wide (≤ 630, so a centered square crop — iMessage/Slack — keeps it whole),
  centered on the canvas.
- Re-runnable recipe (PIL, once per change to the source logo):

  ```python
  from PIL import Image
  logo = Image.open("_dev_BRAND_GUIDE/Logos/Terminal_Main_Light.png").convert("RGBA")
  logo = logo.resize((600, round(logo.height * 600 / logo.width)), Image.LANCZOS)
  canvas = Image.new("RGB", (1200, 630), (0xFB, 0xFA, 0xF5))  # --bg-canvas light
  canvas.paste(logo, ((1200 - logo.width) // 2, (630 - logo.height) // 2), logo)
  canvas.save("og-image.png", "PNG", optimize=True)
  ```

### Tags (`index.html`, `arsenal.html`)

Inserted after each page's existing meta description, ahead of `<title>`:

- `og:type=website`, `og:site_name=Terminal Data`, `og:locale=en_US`
- `og:title` / `twitter:title` — each page's own existing `<title>` (copy untouched)
- `og:description` / `twitter:description` — each page's existing meta description (copy untouched)
- `og:url` — index: `https://terminaldataboi.github.io/` · arsenal: `…/arsenal.html`
  (canonical base per README deployment section)
- `og:image` + `twitter:image` — `https://terminaldataboi.github.io/og-image.png`
  (absolute URL; repo-root file → GitHub Pages serves it at `/og-image.png` after push);
  `og:image:width=1200`, `og:image:height=630`, `og:image:alt`
- `twitter:card=summary_large_image`
- No `twitter:site` / `twitter:creator` — no owner handle on record; not fabricated.

**Incidental normalization:** `arsenal.html` `<title>` carried a raw `&` ("Custom Engine & Tool
Suite"); normalized to `&amp;` (valid HTML5 entity, renders identically, matches index.html and
the og:title value).

**No cache-bust bump:** head-only meta change — no CSS/JS touched. `index.html` stays `?v=6`;
`arsenal.html` main.css stays unversioned (cache-bust unification is task `-09` scope).

## Acceptance criteria

| # | Criterion | Status |
|---|-----------|--------|
| 1 | Both pages carry complete OG + twitter:card tags | ✅ 13/13 tag-validity checks per page (served HTML) |
| 2 | og:image resolves (absolute URL on terminaldataboi.github.io) | ✅ absolute URL on canonical host; file at repo root → served at `/og-image.png` after push; local serve 200, byte-identical. Live-URL fetch pending owner push (5+1 commits unpushed). |
| 3 | Link preview verified (preview tool or tag-validity check) | ✅ tag-validity check (the route the AC allows); external preview tools need the pushed URL |
| 4 | No visual/layout impact on either page | ✅ diff confined to `<head>` (+31/−1; the −1 is the `&amp;` normalization); no CSS/JS/body changes; parity-check green |

## Verification

Local server (`python3 -m http.server`, 127.0.0.1:8901, self-contained start→fetch→terminate
script — a stale server on an earlier port produced a false 404 during the first attempt, caught
by the byte-identity probe):

- `GET /`, `/index.html`, `/arsenal.html`, `/og-image.png` → all 200; **served bytes
  byte-identical to repo files** (identity probe guards against stale-server false positives).
- **Tag validity, 13/13 checks per page**: og:type, og:site_name, og:locale, og:title (== page
  `<title>` decoded), og:description (== meta description), og:url (canonical per page),
  og:image (absolute on canonical host), og:image:w/h (== actual PNG dims), og:image:alt,
  twitter:card=summary_large_image, twitter:title/description/image (mirror og counterparts).
- **og-image**: valid PNG 1200×630 RGB, opaque cream corners (no transparency anywhere in the
  card), 34,953 B.
- `scripts/parity-check.mjs` green (53 index + 66 arsenal `data-i18n` keys) — meta-only change,
  i18n untouched.
- `git diff --stat`: 2 files, +31/−1, all inside `<head>`.

## Judgment calls (flagged for owner veto)

1. **OG image = composited brand logo, not a live logo-card render.** The task allowed either.
   The brand mark is the official asset and fully deterministic (no browser render); the page's
   logo card is the same monitor design rendered as SVG, so visually equivalent. If the owner
   prefers an actual hero screenshot, the source swap is a one-line change + recipe re-run.
2. **Card background = light-theme canvas cream (#FBFAF5).** The dark variant
   (`Terminal_Main_Dark`) is dark-slate-on-dark — the frame nearly vanishes on a dark card; the
   light mark on cream reads on both preview themes.
3. **arsenal `<title>` `&`→`&amp;` normalization** — incidental to the edit, renders identically,
   aligns both pages and the og:title value.

## Impact

- Shared links (Instagram DM, email, X/Slack/LinkedIn) will render title + description + large
  preview card once pushed.
- No behavior or layout change for visitors; no new dependencies; i18n parity untouched.
- Files changed: `index.html`, `arsenal.html`, `og-image.png` (new), `TASKS.md`.