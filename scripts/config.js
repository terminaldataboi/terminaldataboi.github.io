// ==========================================================================
// Terminal Data — Configuration
// Brand palette, animation timings, content strings.
// Edit these values to customize without touching logic.
// ==========================================================================

const SVG_NS = "http://www.w3.org/2000/svg";

export const PALETTE = {
  light: {
    slate: "#39495E",
    charcoal: "#071907",
    tan: "#F5CB61",
    magenta: "#DB1F47"
  },
  dark: {
    slate: "#6B7B8D",
    charcoal: "#E8E4DF",
    tan: "#B8A070",
    magenta: "#C45A6A"
  }
};

export const BOOT_TIMING = {
  beamStart: 220,
  monItemDelay: 14,
  promptStart: 720,
  promptItemDelay: 24,
  cursorDelay: 220,
  textStart: 1080,
  textItemDelay: 55,
  glitchDuration: 240,
  dataStart: 1680,
  tanItemDelay: 50,
  dataItemDelay: 6,
  magItemDelay: 45,
  archCharDelay: 28,
  mgmtCharDelay: 28,
  archStartOffset: 140,
  magStartOffset: 260,
  archCharStartOffset: 340,
  mgmtCharStartOffset: 520,
  readyDelay: 2550,
  particleCount: 22,
  particleSpeedMin: 0.15,
  particleSpeedMax: 0.37,
  particleSizeLarge: 3,
  particleSizeSmall: 2,
  largeParticleThreshold: 0.65,
  ambientColors: ["#F5CB61", "#DB1F47", "#39495E"]
};

export const GLYPHS = {
  T: ["#######", "#######", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#..."],
  E: ["######", "######", "##....", "##....", "#####.", "#####.", "##....", "######", "######"],
  R: ["######.", "#######", "##...##", "##...##", "######.", "#####..", "##..##.", "##...##", "##...##"],
  M: ["##.....##", "###...###", "####.####", "##.###.##", "##..#..##", "##.....##", "##.....##", "##.....##", "##.....##"],
  I: ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##..", "######", "######"],
  N: ["##....##", "###...##", "####..##", "##.##.##", "##..####", "##...###", "##....##", "##....##", "##....##"],
  A: ["..####..", ".######.", "##....##", "##....##", "########", "########", "##....##", "##....##", "##....##"],
  L: ["##....", "##....", "##....", "##....", "##....", "##....", "##....", "######", "######"]
};

export const MINI_GLYPHS = {
  D: ["###.", "#..#", "#..#", "#..#", "###."],
  A: [".##.", "#..#", "####", "#..#", "#..#"],
  T: ["####", ".##.", ".##.", ".##.", ".##."]
};

export const FONT_5X5 = {
  A: [".##.", "#..#", "####", "#..#", "#..#"],
  R: ["###.", "#..#", "###.", "#.#.", "#..#"],
  C: [".###", "#...", "#...", "#...", ".###"],
  H: ["#..#", "#..#", "####", "#..#", "#..#"],
  I: ["###", ".#.", ".#.", ".#.", "###"],
  T: ["####", ".##.", ".##.", ".##.", ".##."],
  E: ["####", "#...", "###.", "#...", "####"],
  U: ["#..#", "#..#", "#..#", "#..#", ".##."],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  G: [".###", "#...", "#.##", "#..#", ".###"]
};

export const CHEVRON_MAP = ["##...", ".##..", "..##.", ".##..", "##..."];

export const LOGO_TEXT = {
  wordmark: "TERMINAL",
  dataHeader: ["D", "A", "T", "A"],
  subtextArch: "ARCHITECTURE",
  subtextMgmt: "MANAGEMENT"
};

export const TELEMETRY = {
  initializing: "SYS.BOOT // INITIALIZING...",
  beamIgnition: "SYS.BOOT // CRT_BEAM_IGNITION...",
  mountingChassis: "SYS.BOOT // MOUNTING_CHASSIS_GRID...",
  executeTerminal: "SYS.BOOT // EXEC >_ TERMINAL.SYS",
  loadingKernel: "SYS.BOOT // LOADING_CORE_KERNEL...",
  dataSync: "SYS.BOOT // DATA_ARCHITECTURE_SYNC...",
  ready: "TERMINAL.OS // ONLINE — BOISE, ID"
};

export const TOAST_MESSAGES = {
  glitch: "CRT Sync Pulse Executed",
  darkMode: "Dark CRT Phosphor Active",
  lightMode: "Light Studio Canvas Active"
};

// ===========================================================================
// Motion preference (task-github-landing-page-07 / audit M2)
// Single source of truth for prefers-reduced-motion. Call sites read it LIVE
// (matchMedia), so a mid-session OS preference change is picked up on the next
// boot/glitch/scroll; persistent loops subscribe via onMotionPreferenceChange.
// ===========================================================================

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function onMotionPreferenceChange(callback) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", (e) => callback(e.matches));
  } else if (typeof mq.addListener === "function") {
    // Legacy Safari: listener receives the MediaQueryList itself (.matches).
    mq.addListener((e) => callback(e.matches));
  }
}

// ===========================================================================
// Contact + Mailto — single source of truth (task-github-landing-page-09 /
// audit L4). Owner ruling 2026-12-10 (task-github-landing-page-03):
// JS-composed mailto form — zero third parties; the message is composed in
// the visitor's own mail client. One address (CONTACT_EMAIL) + one subject
// dictionary + one builder; both pages' CTA href and the audience toggle's
// swap go through buildMailto(). The retired duplicate dictionaries
// (COPY.mailtoSubject, COPY.ctaMailto, ARSENAL_COPY.arsenalCtaMailtoSubject)
// are exactly how bug H1 (placeholder address surviving the toggle) hid.
// ===========================================================================

export const CONTACT_EMAIL = "terminal.data.boi@gmail.com";
export const CONTACT_SUBJECT_PREFIX = "Terminal Data - ";

export const MAILTO_SUBJECTS = {
  b2b: "Terminal Data - Free Business Triage",
  b2c: "Terminal Data - Free Personal Checkup"
};

export function buildMailto(mode) {
  const subject = MAILTO_SUBJECTS[mode] || MAILTO_SUBJECTS.b2c;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export const SVG_CONFIG = {
  wordmark: { pxW: 1.95, pxH: 2.05, letterGap: 2.2, startX: 2.2, startY: 49.2 },
  dataHeader: { startX: 53.5, startY: 70.4, pxW: 0.95, pxH: 1.0 },
  subtext: { startX: 43.8, startYArch: 77.6, startYMgmt: 84.2, pxW: 0.85, pxH: 0.92 },
  magentaIcon: { x: 32.5, y: 76.2 },
  tanBox: { y: 72.5 }
};

// ===========================================================================
// Storage guards (task-github-landing-page-09 / audit M4)
// Strict privacy contexts (Safari private browsing historically) throw on
// storage property access and/or setItem; unguarded calls killed the
// audience toggle with an uncaught error. Every storage read/write goes
// through these helpers and degrades silently (session-only behavior).
// ===========================================================================

export function storageGet(area, key) {
  try {
    return window[area].getItem(key);
  } catch (_) {
    return null;
  }
}

export function storageSet(area, key, value) {
  try {
    window[area].setItem(key, value);
    return true;
  } catch (_) {
    return false;
  }
}

// ===========================================================================
// Audience Mode Toggle (B2B / B2C)
// ===========================================================================

let currentMode = "b2c"; // default to consumer/family mode
const AUDIENCE_STORAGE_KEY = "terminal-audience";

export function getMode() {
  return currentMode;
}

export function setMode(mode) {
  if (mode !== "b2b" && mode !== "b2c") return;
  currentMode = mode;
  // Persist preference in URL hash (no page reload needed)
  if (window.location.hash !== `#${mode}`) {
    history.replaceState(null, "", `#${mode}`);
  }
  // Persist in sessionStorage for same-session recall (guarded — audit M4)
  storageSet("sessionStorage", AUDIENCE_STORAGE_KEY, mode);
}

export function loadSavedMode() {
  // Priority: URL hash > sessionStorage > default
  const hash = window.location.hash.replace("#", "");
  if (hash === "b2b" || hash === "b2c") {
    currentMode = hash;
    return;
  }
  const stored = storageGet("sessionStorage", AUDIENCE_STORAGE_KEY);
  if (stored === "b2b" || stored === "b2c") {
    currentMode = stored;
  }
}

// ===========================================================================
// Theme persistence (task-github-landing-page-09 / audit L5; scanline
// persistence removed by task-github-landing-page-12 with its toggle button)
// Audience mode is a per-session context (sessionStorage); theme is a
// standing preference, so it persists in localStorage and survives reloads
// AND revisits. It goes through the guarded helpers above.
// ===========================================================================

const THEME_STORAGE_KEY = "terminal-theme";

export function loadSavedTheme() {
  const saved = storageGet("localStorage", THEME_STORAGE_KEY);
  return saved === "dark" || saved === "light" ? saved : null;
}

export function saveTheme(isDark) {
  storageSet("localStorage", THEME_STORAGE_KEY, isDark ? "dark" : "light");
}

// ===========================================================================
// Copy Dictionary — B2B (business/technical) vs B2C (consumer/family)
// Keys match data-i18n attributes in index.html
// ===========================================================================

export const COPY = {
  eyebrow: {
    b2b: "BOISE, IDAHO // AIR-GAPPED SYSTEMS",
    b2c: "BOISE, IDAHO // PRIVATE PERSONAL ARCHIVES"
  },
  headline: {
    b2b: "Your files, consolidated and under your control—without touching the cloud.",
    b2c: "Rescue your scattered photos, videos, and files—and keep them off the cloud."
  },
  lead: {
    b2b: "Terminal Data builds deterministic, local-first storage and archive systems for businesses, photographers, and families drowning in scattered drives and unindexed files.",
    b2c: "We gather decades of family memories and personal documents from old hard drives, phones, and laptops into one clean, private digital vault you actually own."
  },
  heroBtn: {
    b2b: "Book Free Data Triage",
    b2c: "Book Free Drive Checkup"
  },
  sectionLabel: {
    b2b: "01 // ARCHITECTURE & TRIAGE",
    b2c: "01 // HOW WE HELP"
  },
  sectionTitle: {
    b2b: "Deterministic Local Workflows",
    b2c: "Simple, Private File Organization"
  },
  card1Title: {
    b2b: "Drive Consolidation",
    b2c: "Old Drive Rescue"
  },
  card1Body: {
    b2b: "Merge years of loose external drives, SD cards, and legacy workstations into a single, deduplicated, human-readable directory hierarchy.",
    b2c: "Gather years of loose hard drives, thumb drives, and memory cards into one clean, easy-to-browse folder system-with all duplicate files removed."
  },
  card2Title: {
    b2b: "Media & Record Indexing",
    b2c: "Photo & Document Sorting"
  },
  card2Body: {
    b2b: "Automated EXIF chronological sorting for RAW/photo libraries, paired with local OCR extraction for legacy PDFs and business archives.",
    b2c: "Automatically organize tens of thousands of family photos and videos by date, and make scanned paperwork and PDFs easy to search."
  },
  card3Title: {
    b2b: "Sovereign Backups",
    b2c: "Private Home Backups"
  },
  card3Body: {
    b2b: "On-premise, air-gapped backup architectures engineered for multi-decade durability-zero recurring cloud fees or third-party exposure.",
    b2c: "Set up a reliable, physical backup system right in your home that lasts for decades-with zero monthly cloud subscriptions or privacy leaks."
  },
  card4Title: {
    b2b: "Data Architecture Consulting",
    b2c: "Architecture Planning"
  },
  card4Body: {
    b2b: "Custom architecture planning. We assess your current storage footprint and design a sustainable system around your specific needs, built without off-the-shelf constraints.",
    b2c: "Every collection is different. We design a sustainable data system around your specific needs, organized to fit how you actually work, not a one-size-fits-all template."
  },
  // Bring It Home section (copy review 2026-12-11, owner-approved)
  homeLabel: {
    b2b: "03 // BRING IT HOME",
    b2c: "03 // BRING IT HOME"
  },
  homeTitle: {
    b2b: "Decouple Your Archive From Cloud Rent",
    b2c: "Your Memories Deserve a Shelf, Not a Subscription"
  },
  homeBody: {
    b2b: "SaaS storage monetizes ongoing access to your data, and revokes it the moment you stop paying. We extract full-fidelity copies from your cloud platforms, consolidate them onto on-premise media, and hand you a subscription-free archive your organization controls end to end.",
    b2c: "Cloud storage rents you access to your own life. We help you download everything - photos, videos, documents - out of iCloud, Google Photos, Dropbox, and OneDrive, organize it onto physical drives you actually own, and retire the monthly bills for good. No subscriptions. No lock-in. No surprise price hikes."
  },
  ctaEyebrow: {
    b2b: "INITIAL DIAGNOSTIC // NO OBLIGATION",
    b2c: "FREE CONSULTATION // NO PRESSURE"
  },
  ctaTitle: {
    b2b: "Start with a Free 30-Minute Data & Storage Triage",
    b2c: "Start with a Free 30-Minute Photo & File Checkup"
  },
  ctaBody: {
    b2b: "Not sure what is sitting on your old drives or how to structure a growing archive? We will map out your current storage footprint, identify silent data-rot risks, and hand you a plain-English action plan.",
    b2c: "Not sure what is trapped on a drawer full of old hard drives or laptops? We will review what you have, flag any failing drives before memories are lost, and give you a simple plan to get everything organized."
  },
  // NOTE (task-github-landing-page-09 / audit L4): mailtoSubject + ctaMailto
  // retired — the single source of truth is CONTACT_EMAIL + MAILTO_SUBJECTS +
  // buildMailto() above. Both pages consumed identical subjects; the triplicated
  // dictionaries are how bug H1 (placeholder address surviving the toggle) hid.
  // Contact form (task-github-landing-page-03) — labels, placeholders,
  // validation messages, and status/fallback copy.
  cfNameLabel: {
    b2b: "Contact name",
    b2c: "Your name"
  },
  cfNamePh: {
    b2b: "e.g. Acme Studio",
    b2c: "e.g. Sam Family"
  },
  cfEmailLabel: {
    b2b: "Email",
    b2c: "Email"
  },
  cfEmailPh: {
    b2b: "you@company.com",
    b2c: "you@example.com"
  },
  cfTopicLabel: {
    b2b: "What needs triaging?",
    b2c: "What needs rescuing?"
  },
  cfMsgLabel: {
    b2b: "Brief the situation",
    b2c: "Tell us about it"
  },
  cfMsgPh: {
    b2b: "Drive count, formats, volumes, timeline-whatever helps",
    b2c: "Drives, laptops, photo counts-anything that helps"
  },
  cfSubmit: {
    b2b: "Compose Email via My Mail App",
    b2c: "Compose Email via My Mail App"
  },
  cfErrName: {
    b2b: "Please add a contact name.",
    b2c: "Please add your name."
  },
  cfErrEmail: {
    b2b: "Please add a valid email so we can reply.",
    b2c: "Please add a valid email so we can reply."
  },
  cfErrMsg: {
    b2b: "Please add a short brief ( a line or two is plenty ).",
    b2c: "Please add a short message ( a line or two is plenty )."
  },
  cfStatus: {
    b2b: "Email composed—your mail app should open to send it.",
    b2c: "Email composed—your mail app should open to send it."
  },
  cfFallback: {
    b2b: "Mail app didn't open? Write us directly:",
    b2c: "Mail app didn't open? Write us directly:"
  },
  // FAQ + pricing headers and body copy (task-github-landing-page-06 / audit M1).
  // Existing HTML text = b2c baseline; b2b variants adapt tone, facts unchanged.
  faqLabel: {
    b2b: "02 // OPERATIONS & SAFEGUARDS",
    b2c: "02 // COMMON QUESTIONS"
  },
  faqTitle: {
    b2b: "Operational Questions, Answered",
    b2c: "Frequently Asked Questions"
  },
  faqQ1: {
    b2b: "What is the typical turnaround for a consolidation job?",
    b2c: "How long does a typical drive rescue take?"
  },
  faqA1: {
    b2b: "Standard jobs process within 1-2 business days; large arrays ( 10+ drives ) run 5+ business days. You receive a committed timeline during the initial diagnostic.",
    b2c: "Most drives are processed within 1-2 business days. Large arrays ( 10+ drives ) may take 5+ business days. We'll give you a timeline during your free checkup."
  },
  faqQ2: {
    b2b: "What safeguards apply while our data is in your custody?",
    b2c: "Is my data safe during the process?"
  },
  faqA2: {
    b2b: "Chain of custody: we work on cloned data only - originals are never modified. All processing happens at our office or at your site, air-gapped, with zero cloud connectivity.",
    b2c: "Absolutely. We work on cloned data only - your original drives are never modified. All work happens at our office, or at yours with zero cloud connectivity."
  },
  faqQ3: {
    b2b: "What if a drive won't spin up?",
    b2c: "What if a drive won't spin up?"
  },
  faqA3: {
    b2b: "Many drives that appear dead are recoverable with specialized equipment. Mechanical failure assessment is included in the initial diagnostic, with documented next steps.",
    b2c: "Many drives that appear dead can be recovered with specialized tools. We assess mechanical failures during the free checkup and recommend next steps."
  },
  faqQ4: {
    b2b: "Do you offer ongoing backup services?",
    b2c: "Do you offer ongoing backup services?"
  },
  faqA4: {
    b2b: "Yes. Post-rescue, we implement scheduled backups on physical media rotation - on-premise, no cloud, no recurring subscriptions.",
    b2c: "Yes. After the initial rescue, we can set up automated backup schedules using physical media rotation - no cloud, no subscriptions."
  },
  faqQ5: {
    b2b: "How is pricing determined?",
    b2c: "How much does it cost?"
  },
  faqA5: {
    b2b: "Pricing scales with drive count, data volume, and complexity. The free 30-minute diagnostic includes a detailed estimate with no obligation.",
    b2c: "Pricing depends on drive count, data volume, and complexity. Your free 30-minute checkup includes a detailed estimate with no obligation."
  },
  pricingLabel: {
    b2b: "04 // ENGAGEMENT & PRICING",
    b2c: "04 // PRICING"
  },
  pricingTitle: {
    b2b: "Transparent, Scope-Based Pricing",
    b2c: "Simple, Transparent Pricing"
  },
  tier1Desc: {
    b2b: "1-2 drives, up to 2TB - workstation or small-office scope",
    b2c: "1-2 drives, up to 2TB of data"
  },
  tier1F1: {
    b2b: "Full-drive rescue & structured organization",
    b2c: "Full drive rescue & organization"
  },
  tier1F2: {
    b2b: "Media indexing by EXIF date",
    b2c: "Photo & video sorting by date"
  },
  tier1F3: {
    b2b: "Deterministic deduplication",
    b2c: "Duplicate removal"
  },
  tier1F4: {
    b2b: "Free 30-min diagnostic",
    b2c: "Free 30-min checkup"
  },
  tier2Desc: {
    b2b: "3-5 drives, up to 10TB - studio or department scope",
    b2c: "3-5 drives, up to 10TB of data"
  },
  tier2F1: {
    b2b: "Everything in Starter",
    b2c: "Everything in Starter"
  },
  tier2F2: {
    b2b: "OCR extraction for legacy documents & PDFs",
    b2c: "OCR for scanned documents"
  },
  tier2F3: {
    b2b: "Catalog & relationship indexing",
    b2c: "Family tree organization"
  },
  tier2F4: {
    b2b: "Physical backup media included",
    b2c: "Physical backup media included"
  },
  tier3Desc: {
    b2b: "6+ drives, large archives, complex or multi-site setups",
    b2c: "6+ drives, large archives, complex setups"
  },
  tier3F1: {
    b2b: "Everything in Family Archive",
    b2c: "Everything in Family Archive"
  },
  tier3F2: {
    b2b: "Legacy format migration",
    b2c: "Legacy format migration"
  },
  tier3F3: {
    b2b: "Multi-decade retention planning",
    b2c: "Multi-generational organization"
  },
  tier3F4: {
    b2b: "On-prem backup schedule implementation",
    b2c: "Ongoing backup schedule setup"
  }
};

export default SVG_NS;
