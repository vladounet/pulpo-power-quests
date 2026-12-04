#!/usr/bin/env node
/* Checks the translations of every course (or one: node tools/check-i18n.js electrikit):
   - every language has exactly the same keys as English (no missing, no extra), core strings included
   - lists/arrays have the same length, and {placeholders} match
   - every static key used in core, the course pages, missions and widgets exists in English
   Exit code 1 if anything is wrong. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");
const ls = (d, ext) => fs.existsSync(d) ? fs.readdirSync(d).filter(f => !ext || f.endsWith(ext)) : [];

function merge(t, s) {
  for (const k in s) {
    if (s[k] && typeof s[k] === "object" && !Array.isArray(s[k])) merge(t[k] = t[k] || {}, s[k]);
    else t[k] = s[k];
  }
}
const flat = (o, p = "", out = {}) => {
  for (const k in o) {
    const key = p ? `${p}.${k}` : k;
    if (o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) flat(o[k], key, out); else out[key] = o[k];
  }
  return out;
};
/* strings of one course: core layer + course layer (course overrides core) */
function load(course) {
  const dicts = {};
  const sandbox = { Quest: { i18n: { add(lang, d) { merge(dicts[lang] = dicts[lang] || {}, d); } } } };
  for (const f of ls(path.join(root, "core/i18n"), ".js"))
    vm.runInNewContext(fs.readFileSync(path.join(root, "core/i18n", f), "utf8"), sandbox, { filename: `core/i18n/${f}` });
  const dir = path.join(root, "courses", course, "i18n");
  for (const lang of ls(dir))
    for (const f of ls(path.join(dir, lang), ".js"))
      vm.runInNewContext(fs.readFileSync(path.join(dir, lang, f), "utf8"), sandbox, { filename: `courses/${course}/i18n/${lang}/${f}` });
  const F = {}; for (const l in dicts) F[l] = flat(dicts[l]);
  return F;
}

const courses = process.argv[2] ? [process.argv[2]] : ls(path.join(root, "courses")).filter(c => fs.existsSync(path.join(root, "courses", c, "course.js")));
let bad = 0;
for (const course of courses) {
  const F = load(course);
  const problems = [];
  if (!F.en) { console.error(`${course}: no English strings`); process.exit(1); }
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
  // static keys referenced from code (keys built with ${...} are skipped)
  const cdir = `courses/${course}`;
  const files = [
    ...ls(path.join(root, "core"), ".js").map(f => `core/${f}`),
    ...ls(path.join(root, "core/widgets"), ".js").map(f => `core/widgets/${f}`),
    ...ls(path.join(root, cdir), ".html").map(f => `${cdir}/${f}`),
    ...ls(path.join(root, cdir, "missions"), ".js").map(f => `${cdir}/missions/${f}`),
    ...ls(path.join(root, cdir, "widgets"), ".js").map(f => `${cdir}/widgets/${f}`)
  ];
  const exists = k => k in F.en || Object.keys(F.en).some(x => x.startsWith(k + "."));
  for (const f of files) {
    const src = fs.readFileSync(path.join(root, f), "utf8");
    const keys = [
      ...src.matchAll(/data-i18n(?:-aria|-title)?="([\w.]+)"/g),
      ...src.matchAll(/\bt\(\s*"([\w.]+)"\s*[,)]/g),
      ...src.matchAll(/\b(?:name|intro|hint|win|label|h2|next|lines|trouble|say)\s*:\s*"([a-z]\w*\.[\w.]+)"/g),
      ...src.matchAll(/\b(?:say|ctx\.say|api\.say)\(\s*"([a-z]\w*\.[\w.]+)"/g)
    ].map(m => m[1]);
    for (const k of new Set(keys)) if (!exists(k)) problems.push(`${f}: unknown key ${k}`);
  }
  if (problems.length) { bad += problems.length; console.log(`${course}:\n  ` + problems.join("\n  ")); }
  else console.log(`✓ ${course}: ${Object.keys(F.en).length} keys, all present in: ${Object.keys(F).join(", ")}`);
}
if (bad) { console.log(`\n✗ ${bad} problem(s)`); process.exitCode = 1; }
