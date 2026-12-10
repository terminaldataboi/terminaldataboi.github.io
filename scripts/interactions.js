// ===========================================================================
// Terminal Data — Interactions
// Theme toggle, scanlines toggle, logo tilt, glitch pulse, toast notifications,
// and B2B/B2C audience mode toggle with copy swapping.
// Receives playBootSequence as a dependency-injected callback.
// ===========================================================================

import { PALETTE, TOAST_MESSAGES, COPY, getMode, setMode, loadSavedMode, prefersReducedMotion, buildMailto, loadSavedTheme, saveTheme, loadSavedScanlines, saveScanlines } from "./config.js";
import { ARSENAL_COPY } from "./arsenal-copy.js";
import { triggerGlitch, isCurrentlyBooting } from "./boot-sequence.js";

let isDarkMode = false;
// Reduced motion (task-github-landing-page-07 / audit M2): scanlines default
// OFF for motion-preferring visitors; the toggle remains functional so anyone
// can opt back in.
let scanlinesEnabled = !prefersReducedMotion();

export function applyThemeColors() {
  const active = isDarkMode ? PALETTE.dark : PALETTE.light;
  document.querySelectorAll("#terminal-svg rect[data-color-key]").forEach((el) => {
    const key = el.getAttribute("data-color-key");
    if (active[key]) el.setAttribute("fill", active[key]);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2000);
}

// ===========================================================================
// Audience Mode Toggle — B2B / B2C Copy Swapping
// ===========================================================================

const MODE_LABELS = { b2b: "B2B", b2c: "B2C" };
const MODE_TOAST = { b2b: "Business (B2B) mode", b2c: "Personal (B2C) mode" };

function swapCopy() {
  const mode = getMode();

  // Determine which dictionary to use based on current page
  const isArsenal = window.location.pathname.includes("arsenal.html") || window.location.pathname.endsWith("/arsenal");
  const baseDict = COPY;
  const arsenalDict = ARSENAL_COPY;

  // Text content swaps for data-i18n elements
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    // Try arsenal dict first (arsenal-specific keys), then fall back to base dict
    const dict = isArsenal ? arsenalDict : baseDict;
    if (dict[key] && dict[key][mode]) {
      el.textContent = dict[key][mode];
    }
  });

  // Placeholder attribute swaps (e.g. contact form inputs)
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const dict = isArsenal ? arsenalDict : baseDict;
    if (dict[key] && dict[key][mode]) {
      el.setAttribute("placeholder", dict[key][mode]);
    }
  });

  // Mailto link — single source of truth (task-github-landing-page-09 /
  // audit L4): buildMailto() from config.js. Both pages share one subject
  // dictionary; no page-specific branch, no literal address in this file.
  const mailtoLink = document.getElementById("mailto-link");
  if (mailtoLink) {
    mailtoLink.href = buildMailto(mode);
  }

  // Update toggle button label
  const btn = document.getElementById("btn-audience");
  if (btn) {
    btn.textContent = MODE_LABELS[mode];
    btn.title = mode === "b2c" ? "Switch to Business (B2B)" : "Switch to Personal (B2C)";
    // aria-pressed reflects state (task-github-landing-page-07 / audit L6):
    // pressed = Business (B2B) mode active.
    btn.setAttribute("aria-pressed", String(mode === "b2b"));
  }
}

function toggleAudienceMode() {
  const current = getMode();
  const next = current === "b2c" ? "b2b" : "b2c";
  setMode(next);
  swapCopy();
  triggerGlitch(200);
  showToast(MODE_TOAST[next]);
}

export function initInteractions(bootSequenceFn, onBootReady) {
  const card = document.getElementById("logo-card");
  const btnReplay = document.getElementById("btn-replay");
  const btnTheme = document.getElementById("btn-theme");
  const btnScanlines = document.getElementById("btn-scanlines");
  const scanlineOverlay = document.getElementById("scanline-overlay");

  // 3D tilt on mouse move
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${nx * 8}deg) rotateX(${-ny * 8}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
  });

  // Click: glitch pulse
  card.addEventListener("click", () => {
    if (!isCurrentlyBooting()) {
      triggerGlitch(280);
      showToast(TOAST_MESSAGES.glitch);
    }
  });

  // Double-click: replay boot
  card.addEventListener("dblclick", () => {
    bootSequenceFn(onBootReady);
    showToast(TOAST_MESSAGES.reboot);
  });

  // Replay button
  btnReplay.addEventListener("click", () => {
    bootSequenceFn(onBootReady);
    showToast(TOAST_MESSAGES.reboot);
  });

  // Theme toggle — aria-pressed reflects dark-mode state (task-github-landing-page-07).
  // Saved preference wins on load (task-github-landing-page-09 / audit L5).
  if (loadSavedTheme() === "dark") {
    isDarkMode = true;
    document.body.classList.add("dark-mode");
  }
  btnTheme.textContent = isDarkMode ? "Light Studio" : "Dark CRT";
  btnTheme.setAttribute("aria-pressed", String(isDarkMode));
  if (isDarkMode) applyThemeColors();
  btnTheme.addEventListener("click", () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle("dark-mode", isDarkMode);
    btnTheme.textContent = isDarkMode ? "Light Studio" : "Dark CRT";
    btnTheme.setAttribute("aria-pressed", String(isDarkMode));
    saveTheme(isDarkMode);
    applyThemeColors();
    triggerGlitch(200);
    showToast(isDarkMode ? TOAST_MESSAGES.darkMode : TOAST_MESSAGES.lightMode);
  });

  // Scanlines toggle — aria-pressed reflects on/off state (task-github-landing-page-07).
  // A saved preference overrides the reduced-motion default when present
  // (task-github-landing-page-09 / audit L5); the toggle stays functional either way.
  const savedScanlines = loadSavedScanlines();
  if (savedScanlines !== null) {
    scanlinesEnabled = savedScanlines === "on";
  }
  const applyScanlines = () => {
    scanlineOverlay.classList.toggle("hidden-scanlines", !scanlinesEnabled);
    btnScanlines.textContent = scanlinesEnabled ? "Scanlines: On" : "Scanlines: Off";
    btnScanlines.setAttribute("aria-pressed", String(scanlinesEnabled));
  };
  applyScanlines(); // sync initial state (saved pref, else reduced-motion default)
  btnScanlines.addEventListener("click", () => {
    scanlinesEnabled = !scanlinesEnabled;
    applyScanlines();
    saveScanlines(scanlinesEnabled);
  });

  // Audience mode toggle (B2B / B2C)
  const btnAudience = document.getElementById("btn-audience");
  if (btnAudience) {
    btnAudience.setAttribute("aria-pressed", String(getMode() === "b2b"));
    btnAudience.addEventListener("click", toggleAudienceMode);
  }

  // Back-to-top: reveal after scrolling past the fold
  const btnBackToTop = document.getElementById("btn-back-to-top");
  if (btnBackToTop) {
    const updateBackToTop = () => {
      btnBackToTop.classList.toggle("visible", window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    btnBackToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Listen for URL hash changes (e.g., direct link with #b2b)
  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "b2b" || hash === "b2c") {
      setMode(hash);
      swapCopy();
    }
  });

  // On init: load saved mode and apply copy. swapCopy() also wires the
  // mailto href (single source of truth — task-github-landing-page-09);
  // the separate init-time href wiring was removed as a redundant second path.
  loadSavedMode();
  swapCopy();
}
