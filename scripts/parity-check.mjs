// ===========================================================================
// Terminal Data — i18n key parity check (dev tool, not loaded by pages)
// Usage: node scripts/parity-check.mjs   (run from the repo root)
//
// Verifies that every data-i18n / data-i18n-placeholder key on each page
// resolves in that page's copy dictionary (index.html -> COPY,
// arsenal.html -> ARSENAL_COPY) with BOTH b2b and b2c values. Also reports
// dead dictionary keys (present in a dict, consumed by no page) as warnings.
//
// Built for task-github-landing-page-06 (audit M1 root cause: copy
// dictionaries grew faster than the HTML wiring and nothing validated
// parity). Exit code 1 on any failure.
// ===========================================================================

import { readFileSync } from "node:fs";
import { COPY } from "./config.js";
import { ARSENAL_COPY } from "./arsenal-copy.js";

// Keys consumed programmatically (contact-form.js validation + status), not
// via data-i18n attributes — exempt from the dead-key check. (The mailto
// subject/key entries were retired in task-github-landing-page-09 / audit L4:
// mailto URLs now come from config.js buildMailto(), not from dictionaries.)
const JS_CONSUMED = new Set([
  "cfErrName", "cfErrEmail", "cfErrMsg", "cfStatus"
]);

const PAGES = [
  { file: "index.html", dict: COPY, dictName: "COPY" },
  { file: "arsenal.html", dict: ARSENAL_COPY, dictName: "ARSENAL_COPY" },
];

let failures = 0;
const consumedKeys = new Set();

for (const { file, dict, dictName } of PAGES) {
  const html = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  const keys = new Set();
  for (const m of html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)) {
    keys.add(m[1]);
  }
  keys.forEach((k) => consumedKeys.add(k));

  for (const key of [...keys].sort()) {
    const entry = dict[key];
    if (!entry) {
      console.error(`FAIL [${file}] key "${key}" is missing from ${dictName}`);
      failures++;
      continue;
    }
    for (const mode of ["b2b", "b2c"]) {
      if (typeof entry[mode] !== "string" || !entry[mode].trim()) {
        console.error(`FAIL [${file}] key "${key}" has no ${mode} value in ${dictName}`);
        failures++;
      }
    }
  }
  console.log(`checked ${file}: ${keys.size} data-i18n keys against ${dictName}`);
}

// Dead keys: in a dictionary, referenced by no page, not JS-consumed.
for (const [dictName, dict] of [["COPY", COPY], ["ARSENAL_COPY", ARSENAL_COPY]]) {
  for (const key of Object.keys(dict)) {
    if (!consumedKeys.has(key) && !JS_CONSUMED.has(key)) {
      console.warn(`WARN [${dictName}] dead key "${key}" — no data-i18n consumer on any page`);
    }
  }
}

if (failures > 0) {
  console.error(`\n${failures} parity failure(s)`);
  process.exit(1);
}
console.log("\nParity OK — every data-i18n key resolves with b2b + b2c values on both pages.");