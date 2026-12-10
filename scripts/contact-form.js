// ===========================================================================
// Terminal Data — Contact Form (JS-composed mailto)
// Owner ruling 2026-12-10 (task-github-landing-page-03): zero third parties.
// The visitor's message is composed in their own mail client — nothing
// transits a third-party server. Validation is client-side; on submit we
// build an encoded mailto: URL, offer it as a retry link, and navigate.
// ===========================================================================

import { COPY, CONTACT_EMAIL, CONTACT_SUBJECT_PREFIX, getMode } from "./config.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameEl = document.getElementById("cf-name");
  const emailEl = document.getElementById("cf-email");
  const topicEl = document.getElementById("cf-topic");
  const msgEl = document.getElementById("cf-message");
  const errorEl = document.getElementById("cf-error");
  const statusEl = document.getElementById("cf-status");
  const directLink = document.getElementById("cf-direct-link");

  // Single source for the address: config.js CONTACT_EMAIL
  if (directLink) {
    directLink.href = `mailto:${CONTACT_EMAIL}`;
    directLink.textContent = CONTACT_EMAIL;
  }

  function showError(message, focusEl) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    statusEl.hidden = true;
    if (focusEl) focusEl.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorEl.hidden = true;
    statusEl.hidden = true;

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const topic = topicEl.value;
    const message = msgEl.value.trim();
    const mode = getMode();

    if (!name) return showError(COPY.cfErrName[mode], nameEl);
    if (!EMAIL_RE.test(email)) return showError(COPY.cfErrEmail[mode], emailEl);
    if (!message) return showError(COPY.cfErrMsg[mode], msgEl);

    const subject = `${CONTACT_SUBJECT_PREFIX}${topic}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      "",
      message
    ].join("\r\n");
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Retry path: plain link in case the navigation is blocked or no
    // mail handler is registered.
    if (directLink) directLink.href = mailto;

    window.location.href = mailto;

    statusEl.textContent = COPY.cfStatus[mode];
    statusEl.hidden = false;
  });
}