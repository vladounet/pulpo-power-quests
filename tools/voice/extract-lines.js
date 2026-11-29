#!/usr/bin/env node
/* Extracts every line the guide speaks in a course, for text-to-speech.
   Output: .work/voice/<course>/lines/<lang>.jsonl, one line per sentence bubble:
     {"id": "...", "lang": "fr", "mood": "wow", "key": "m02.hook[0]", "text": "<original>", "say": "<cleaned for TTS>"}
   The id is a hash of language + original text (same function as Quest.voiceId in assets/quest.js),
   so changing a sentence automatically gives it a new id, and therefore a new recording.
   Strings come from core/i18n/<lang>.js (shared) and courses/<course>/i18n/<lang>/*.js (the course wins).
   Usage: node tools/voice/extract-lines.js [course]     → default course: electrikit; writes all languages */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..", "..");

/* ---- keep in sync with voiceId() in assets/quest.js ---- */
function voiceId(lang, text) {
  let h1 = 0x811c9dc5, h2 = 0x01000193 ^ 0x5bd1e995;
  const s = lang + "|" + text;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

const course = process.argv[2] || "electrikit";
const cdir = path.join(root, "courses", course);
if (!fs.existsSync(path.join(cdir, "course.js"))) { console.error(`No course at courses/${course}/`); process.exit(1); }
const dicts = {};
function merge(t, s) { for (const k in s) { if (s[k] && typeof s[k] === "object" && !Array.isArray(s[k])) merge(t[k] = t[k] || {}, s[k]); else t[k] = s[k]; } }
const layers = { core: {}, course: {} };
const sandbox = { Quest: { i18n: { add(lang, d, layer = "course") { merge(layers[layer][lang] = layers[layer][lang] || {}, d); } } } };
for (const f of fs.readdirSync(path.join(root, "core", "i18n")).filter(f => f.endsWith(".js")))
  vm.runInNewContext(fs.readFileSync(path.join(root, "core", "i18n", f), "utf8"), sandbox);
for (const lang of fs.readdirSync(path.join(cdir, "i18n")))
  for (const f of fs.readdirSync(path.join(cdir, "i18n", lang)).filter(f => f.endsWith(".js")))
    vm.runInNewContext(fs.readFileSync(path.join(cdir, "i18n", lang, f), "utf8"), sandbox);
for (const lang of Object.keys(layers.course)) { dicts[lang] = {}; merge(dicts[lang], layers.core[lang] || {}); merge(dicts[lang], layers.course[lang]); }

/* Words for symbols, per language */
const WORDS = {
  en: { plus: "plus", minus: "minus", volt: "volts", arrow: ", then " },
  fr: { plus: "plus", minus: "moins", volt: "volts", arrow: ", puis " },
  de: { plus: "Plus", minus: "Minus", volt: "Volt", arrow: ", dann " }
};

function clean(text, lang) {
  const w = WORDS[lang] || WORDS.en;
  return text
    .replace(/<[^>]+>/g, "")                                   // HTML tags
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/(\d)\s?V\b/g, `$1 ${w.volt}`)                     // 2.5 V → 2.5 volts
    .replace(/\s*→\s*/g, w.arrow)
    .replace(/(^|[\s(«„"])\+(?=[\s.,!?)»“"]|$)/g, `$1${w.plus}`)  // lone + / −
    .replace(/(^|[\s(«„"])[−-](?=[\s.,!?)»“"]|$)/g, `$1${w.minus}`)
    .replace(/[\p{Extended_Pictographic}★⭐️‍]/gu, "") // emoji, ★, ⭐
    // no space before punctuation, even in French: the TTS treats " !" as a separate token and fades the last word
    .replace(/[\s\u00a0\u202f]+([.,!?;:…])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/* What counts as spoken: {t, mood} objects, plain strings inside arrays that are dialogue
   (contain at least one {t} object), and *.intro strings (always passed to Pulpo). */
const isLine = v => v && typeof v === "object" && !Array.isArray(v) && typeof v.t === "string";
function walk(node, key, out) {
  if (Array.isArray(node)) {
    const dialogue = node.some(isLine) || /(^|\.)(hook|intro|lines|learned|done|win|l2win|hints)$/.test(key);
    node.forEach((v, i) => {
      if (isLine(v)) out.push({ key: `${key}[${i}]`, text: v.t, mood: v.mood || "happy" });
      else if (typeof v === "string" && dialogue) out.push({ key: `${key}[${i}]`, text: v, mood: "happy" });
    });
  } else if (isLine(node)) {
    out.push({ key, text: node.t, mood: node.mood || "happy" });
  } else if (node && typeof node === "object") {
    for (const k in node) walk(node[k], key ? `${key}.${k}` : k, out);
  } else if (typeof node === "string" && /\.intro$/.test(key)) {
    out.push({ key, text: node, mood: "happy" });
  }
}

const outDir = path.join(root, ".work", "voice", course, "lines");
fs.mkdirSync(outDir, { recursive: true });
for (const lang of Object.keys(dicts).sort()) {
  const items = [];
  walk(dicts[lang], "", items);
  const seen = new Set(), rows = [];
  for (const it of items) {
    if (/\{\w+\}/.test(it.text)) continue;           // lines with {placeholders} change at runtime: not pre-recorded
    const id = voiceId(lang, it.text);
    if (seen.has(id)) continue; seen.add(id);
    rows.push(JSON.stringify({ id, lang, mood: it.mood, key: it.key, text: it.text, say: clean(it.text, lang) }));
  }
  fs.writeFileSync(path.join(outDir, `${lang}.jsonl`), rows.join("\n") + "\n");
  console.log(`${lang}: ${rows.length} lines → .work/voice/${course}/lines/${lang}.jsonl`);
}
