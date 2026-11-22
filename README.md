# Terminal Data — Landing Page

Retro CRT-terminal styled landing page for **Terminal Data** — a local data sovereignty and personal archive service based in Boise, Idaho.

## Pages

- **`index.html`** — Main landing page (hero, capabilities grid, CTA)
- **`arsenal.html`** — Comparison matrix page (custom toolchain vs off-the-shelf)

## Features

- CRT boot sequence animation (SVG layers, particle canvas, glitch effects)
- B2B / B2C audience toggle with full copy swapping
- Dark / Light theme toggle
- Scanlines overlay toggle
- 3D tilt on logo card hover
- Modular CSS architecture (12 files, design tokens)
- Pixel font system (8-BIT-WONDER, Perfect_DOS_VGA_437, nokiafc22)
- Responsive layout
- Zero dependencies — pure HTML/CSS/JS

## Structure

```
├── index.html              # Main landing page
├── arsenal.html            # Tools comparison page
├── favicon.png             # Custom pixel favicon
├── scripts/
│   ├── main.js             # Orchestrator (entry point)
│   ├── svg-builder.js      # Pixel-art SVG logo layers
│   ├── ambient-canvas.js   # Particle system
│   ├── boot-sequence.js    # CRT boot animation
│   ├── interactions.js     # Theme, scanlines, audience toggle
│   └── config.js           # Palette, timings, copy dictionary
├── styles/
│   ├── main.css            # Aggregator (imports all)
│   ├── variables.css       # Design tokens (colors, fonts, spacing)
│   ├── reset.css           # Normalize/reset
│   ├── base.css            # Base typography
│   ├── layout.css          # Grid, wrapper, sections
│   ├── effects.css         # CRT, scanlines, toast, glitch
│   ├── header.css          # Top bar navigation
│   ├── hero.css            # Hero section
│   ├── buttons.css         # CTA buttons
│   ├── cards.css           # Capabilities grid cards
│   ├── cta.css             # Consultation CTA box
│   ├── footer.css          # Footer
│   ├── favicon-markers.css # Custom favicon marker
│   └── responsive.css      # Media queries
└── _dev_BRAND_GUIDE/       # Fonts, logos, color guide
```

## Development

Open `index.html` directly in a browser — no build step required.

### Key Config

Edit `scripts/config.js` to customize:
- **PALETTE** — Light/dark color scheme
- **BOOT_TIMING** — Animation speeds and particle settings
- **COPY** — B2B/B2C text dictionary
- **GLYPHS / MINI_GLYPHS** — Pixel font character maps

### Audience Toggle

Click the **B2C / B2B** button in the top bar to swap between consumer and business copy. The mode persists via URL hash (`#b2b`, `#b2c`) and sessionStorage.

### Theme Toggle

Click **Dark CRT / Light Studio** to switch themes. Scanlines can be toggled independently.

## Deployment

Hosted on GitHub Pages at `https://terminaldataboi.github.io`.

Push to `main` to deploy.

## License

Private project — all rights reserved.
