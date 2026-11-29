#!/usr/bin/env node
/* Checks the translations:
   - every language has exactly the same keys as English (no missing, no extra)
   - lists/arrays have the same length, and {placeholders} match
   - every key used in the pages exists in English
   Usage: node tools/check-i18n.js        (exit code 1 if anything is wrong) */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");

const dicts = {};
function merge(t, s) {
  for (const k in s) {
    if (s[k] && typeof s[k] === "object" && !Array.isArray(s[k])) merge(t[k] = t[k] || {}, s[k]);
    else t[k] = s[k];
  }
}
const sandbox = { Quest: { i18n: { add(lang, d) { merge(dicts[lang] = dicts[lang] || {}, d); } } } };
for (const lang of fs.readdirSync(path.join(root, "i18n"))) {
  for (const f of fs.readdirSync(path.join(root, "i18n", lang)).filter(f => f.endsWith(".js"))) {
    vm.runInNewContext(fs.readFileSync(path.join(root, "i18n", lang, f), "utf8"), sandbox, { filename: `i18n/${lang}/${f}` });
  }
}

const flat = (o, p = "", out = {}) => {
  for (const k in o) {
    const key = p ? `${p}.${k}` : k;
    if (o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) flat(o[k], key, out); else out[key] = o[k];
  }
  return out;
};
const F = {}; for (const l in dicts) F[l] = flat(dicts[l]);
if (!F.en) { console.error("No English strings found in i18n/en/"); process.exit(1); }

const problems = [];
const placeholders = v => (JSON.stringify(v).match(/\{\w+\}/g) || []).sort().join(" ");
for (const lang of Object.keys(F).filter(l => l !== "en")) {
  for (const k in F.en) {
    if (!(k in F[lang])) { problems.push(`[${lang}] missing: ${k}`); continue; }
    const a = F.en[k], b = F[lang][k];
    if (Array.isArray(a) !== Array.isArray(b) || (Array.isArray(a) && a.length !== b.length)) problems.push(`[${lang}] different list length: ${k}`);
    if (placeholders(a) !== placeholders(b)) problems.push(`[${lang}] placeholders differ in ${k}: "${placeholders(a)}" vs "${placeholders(b)}"`);
  }
  for (const k in F[lang]) if (!(k in F.en)) problems.push(`[${lang}] extra key not in English: ${k}`);
}

// keys referenced from the pages (static ones only; keys built with ${...} are skipped)
const pageFiles = [
  "index.html",
  ...fs.readdirSync(path.join(root, "missions")).map(f => `missions/${f}`),
  ...fs.readdirSync(path.join(root, "assets")).filter(f => f.endsWith(".js")).map(f => `assets/${f}`)
];
const exists = k => k in F.en || Object.keys(F.en).some(x => x.startsWith(k + "."));
for (const f of pageFiles) {
  const src = fs.readFileSync(path.join(root, f), "utf8");
  const keys = [...src.matchAll(/data-i18n(?:-aria|-title)?="([\w.]+)"/g), ...src.matchAll(/\bt\(\s*"([\w.]+)"\s*[,)]/g)].map(m => m[1]);
  for (const k of new Set(keys)) if (!exists(k)) problems.push(`${f}: unknown key ${k}`);
}

if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`\n✗ ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`✓ ${Object.keys(F.en).length} keys, all present in: ${Object.keys(F).join(", ")}`);
