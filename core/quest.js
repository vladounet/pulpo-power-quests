/* Wonderfull Quests — core engine, shared by every course.
   i18n, characters, speech bubbles, voice, sound, progress, scenes flow, toast, confetti, badges.

   Layers (see README "Architecture"):
     core/                 this engine (no character, no topic)
     characters/<id>/      a guide: look + moods (+ voice pack)
     themes/<id>.css       colours, fonts, background effect
     courses/<id>/         course.js, missions/*.js, i18n/, widgets/, audio/

   A course page loads core/quest.js, then its course.js (which calls Quest.course({...})). */
(function () {
  "use strict";

  /* ---------- where things are ---------- */
  const ROOT = ((document.currentScript && document.currentScript.src) || "").replace(/core\/quest\.js.*$/, "");
  let COURSE = { id: "quest", languages: ["en"], character: null };

  /* ---------- safe storage ---------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ } }
  };
  /* Settings shared by all courses (language, sound, auto-voice). Reads the old "pulpo.*" keys once. */
  const setting = {
    get(k, fallback) { return store.get("wq." + k, store.get("pulpo." + k, fallback)); },
    set(k, v) { store.set("wq." + k, v); }
  };
  /* Keys for this course only (progress, step memory). */
  const courseKey = k => `${COURSE.id}.${k}`;

  /* ---------- loading ---------- */
  const loaded = {};
  function loadScript(src) {
    if (!loaded[src]) {
      loaded[src] = new Promise(resolve => {
        const s = document.createElement("script");
        s.src = src; s.async = false; // download in parallel, run in order
        s.onload = () => resolve(true);
        s.onerror = () => { console.warn("[quest] could not load", src); resolve(false); };
        document.head.appendChild(s);
      });
    }
    return loaded[src];
  }
  function loadStyle(href) {
    if (loaded[href]) return loaded[href];
    return (loaded[href] = new Promise(resolve => {
      const l = document.createElement("link");
      l.rel = "stylesheet"; l.href = href;
      l.onload = l.onerror = () => resolve();
      document.head.appendChild(l);
    }));
  }

  /* ---------- i18n ----------
     Two layers of strings, looked up course first, then core:
       core/i18n/<lang>.js           buttons, navigation, drawing pad… (Quest.i18n.add(lang, {...}, "core"))
       courses/<id>/i18n/<lang>/*.js the course's own text           (Quest.i18n.add(lang, {...}))
     English is always loaded as the fallback. */
  const LANG_LABELS = { en: "EN", fr: "FR", de: "DE", it: "IT", es: "ES", pt: "PT", nl: "NL" };
  const dicts = { core: {}, course: {} };

  function detectLang(langs) {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && langs.includes(q)) { setting.set("lang", q); return q; }
    const saved = setting.get("lang", null);
    if (saved && langs.includes(saved)) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return langs.includes(nav) ? nav : langs[0];
  }
  const lookup = (d, key) => key.split(".").reduce((o, k) => (o == null ? undefined : o[k]), d);
  function fill(v, vars) {
    if (typeof v === "string") return v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    if (Array.isArray(v)) return v.map(x => fill(x, vars));
    if (v && typeof v === "object") { const o = {}; for (const k in v) o[k] = fill(v[k], vars); return o; }
    return v;
  }
  function merge(target, src) {
    for (const k in src) {
      if (src[k] && typeof src[k] === "object" && !Array.isArray(src[k])) merge(target[k] = target[k] || {}, src[k]);
      else target[k] = src[k];
    }
  }

  const i18n = {
    lang: "en",
    add(lang, dict, layer = "course") { const d = dicts[layer]; merge(d[lang] = d[lang] || {}, dict); },
    raw(key) {
      for (const [layer, lang] of [["course", this.lang], ["core", this.lang], ["course", "en"], ["core", "en"]]) {
        const v = lookup(dicts[layer][lang] || {}, key);
        if (v !== undefined) return v;
      }
      return undefined;
    },
    has(key) { return typeof key === "string" && this.raw(key) !== undefined; },
    t(key, vars) {
      const v = this.raw(key);
      if (v === undefined) { console.warn("[i18n] missing:", key); return key; }
      return vars ? fill(v, vars) : v;
    },
    apply(root = document) {
      root.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = this.t(el.dataset.i18n); });
      root.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", this.t(el.dataset.i18nAria)));
      root.querySelectorAll("[data-i18n-title]").forEach(el => el.setAttribute("title", this.t(el.dataset.i18nTitle)));
    },
    setLang(lang) {
      setting.set("lang", lang);
      const u = new URL(location.href); u.searchParams.delete("lang");
      location.href = u.toString();
    }
  };
  const t = (k, v) => i18n.t(k, v);

  /* ---------- course ----------
     Called by courses/<id>/course.js. Loads the theme and the character's stylesheet straight away. */
  function course(def) {
    COURSE = Object.assign({ languages: ["en"], voice: { base: "audio/" } }, def);
    if (COURSE.theme) loadStyle(`${ROOT}themes/${COURSE.theme}.css`);
    if (COURSE.character) {
      loadStyle(`${ROOT}characters/${COURSE.character}/character.css`);
      loadScript(`${ROOT}characters/${COURSE.character}/character.js`);
    }
    (COURSE.styles || []).forEach(href => loadStyle(href));
    return COURSE;
  }

  /* Resolve a script name: a course widget/library (course.scripts) or a core widget (core/widgets/<name>.js). */
  function scriptURL(name) {
    if (COURSE.scripts && COURSE.scripts[name]) return COURSE.scripts[name];
    if (name === "drawpad") return `${ROOT}core/drawpad.js`;
    return `${ROOT}core/widgets/${name}.js`;
  }

  /* Load strings + scripts, build the top bar, and translate the page.
     names: course string files (common is always loaded). opts: { title, scripts: [...], back: href, dots: true } */
  async function ready(names = [], opts = {}) {
    const langs = COURSE.languages;
    i18n.lang = detectLang(langs);
    const load = i18n.lang === "en" ? ["en"] : ["en", i18n.lang];
    const files = ["common", ...names.filter(n => n !== "common")];
    await Promise.all([
      ...load.map(l => loadScript(`${ROOT}core/i18n/${l}.js`)),
      ...files.flatMap(n => load.map(l => loadScript(`i18n/${l}/${n}.js`))),
      ...(opts.scripts || []).map(n => loadScript(scriptURL(n))),
      COURSE.character ? loadScript(`${ROOT}characters/${COURSE.character}/character.js`) : null,
      Voice.load()
    ]);
    document.documentElement.lang = i18n.lang;
    if (!document.querySelector(".topbar")) document.body.prepend(topbar(opts));
    i18n.apply();
    if (opts.title) document.title = t(opts.title);
    const ls = document.getElementById("lang");
    if (ls && langs.length > 1) {
      ls.className = "lang-switch";
      ls.innerHTML = langs.map(k =>
        `<button type="button" data-lang="${k}" class="${k === i18n.lang ? "on" : ""}" aria-pressed="${k === i18n.lang}">${LANG_LABELS[k] || k.toUpperCase()}</button>`).join("");
      ls.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b && b.dataset.lang !== i18n.lang) i18n.setLang(b.dataset.lang); });
    }
    const snd = document.getElementById("sound");
    if (snd) { soundButton(snd); autoButton(snd); }
    if (!document.querySelector("main")) document.body.appendChild(document.createElement("main"));
    addCredit();
    fx();
    document.body.classList.add("i18n-ready");
  }

  function topbar(opts) {
    const h = document.createElement("header");
    h.className = "topbar";
    h.innerHTML = (opts.back ? `<a class="back" href="${opts.back}" data-i18n="nav.map" data-i18n-aria="nav.mapAria"></a>` : "") +
      `<div class="title" id="top-title">${opts.back ? "" : `${COURSE.icon ? COURSE.icon + " " : ""}<span data-i18n="${COURSE.title || "game.title"}"></span>`}</div>` +
      (opts.dots ? `<div class="dots" id="dots"></div>` : "") +
      `<div id="lang"></div><button class="icon-btn" id="sound" type="button"></button>`;
    return h;
  }

  /* ---------- voice: pre-recorded clips (tools/voice) ----------
     <voice.base><lang>/manifest.json maps voiceId → seconds, clips are <voice.base><lang>/<id>.mp3.
     voice.base comes from course.js: "audio/" (next to the course) or a CDN URL.
     Everything fails gracefully: no manifest, a slow CDN, a missing clip, file:// → that line has no
     voice and no play/replay button, and the text always shows. */
  function voiceId(lang, text) { // keep in sync with tools/voice/extract-lines.js
    let h1 = 0x811c9dc5, h2 = 0x01000193 ^ 0x5bd1e995;
    const s = lang + "|" + text;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
    }
    return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
  }
  const Voice = {
    manifest: {}, base: "", bad: new Set(), current: null, text: null, listeners: new Set(),
    auto: setting.get("autovoice", true),   // read every line aloud automatically
    get available() { return Object.keys(this.manifest).length > 0; },
    async load() {
      const base = COURSE.voice && COURSE.voice.base;
      if (!base || location.protocol === "file:") return;
      this.base = new URL(`${base.replace(/\/?$/, "/")}${i18n.lang}/`, location.href).href;
      const ctl = window.AbortController ? new AbortController() : null;
      const timer = setTimeout(() => ctl && ctl.abort(), (COURSE.voice.timeout || 3000)); // a slow CDN never blocks the page
      try {
        const r = await fetch(this.base + "manifest.json", { cache: "no-cache", signal: ctl && ctl.signal });
        const m = r.ok ? await r.json() : null;
        if (m && typeof m === "object" && !Array.isArray(m)) this.manifest = m;
      } catch (e) { /* offline, blocked or no voice for this language: text only */ }
      clearTimeout(timer);
    },
    has(text) { const id = voiceId(i18n.lang, text); return !!this.manifest[id] && !this.bad.has(id); },
    emit(state) { this.listeners.forEach(fn => fn(state, this.text)); }, // playing | ended | stopped | blocked | error
    /* plays the clip for this text if there is one; returns its length in seconds (0 if none) */
    play(text) {
      this.stop();
      const id = voiceId(i18n.lang, text), secs = this.manifest[id];
      if (!secs || this.bad.has(id) || Sfx.muted) return 0;
      const a = new Audio(this.base + id + ".mp3");
      this.current = a; this.text = text;
      const fail = () => { // the clip is missing or broken: forget it, keep the text
        this.bad.add(id);
        if (this.current === a) { this.current = null; this.emit("error"); }
      };
      a.onerror = fail;
      a.onended = () => { if (this.current === a) { this.current = null; this.emit("ended"); } };
      a.play().then(() => { if (this.current === a) this.emit("playing"); }).catch(err => {
        if (this.current !== a) return;
        if (!err || err.name !== "NotAllowedError") { fail(); return; }
        // Browsers block sound on a fresh page until the first tap: play as soon as there is one.
        this.emit("blocked");
        const unlock = () => { if (this.current === a) a.play().then(() => this.emit("playing")).catch(fail); };
        document.addEventListener("pointerdown", unlock, { once: true, capture: true });
      });
      return secs;
    },
    stop() { if (this.current) { const a = this.current; this.current = null; a.pause(); this.emit("stopped"); } },
    setAuto(on) { this.auto = on; setting.set("autovoice", on); if (!on) this.stop(); }
  };

  /* AUTO toggle next to the speaker icon (only when this language has voice clips) */
  function autoButton(soundBtn) {
    if (!Voice.available || document.getElementById("autovoice")) return;
    const b = document.createElement("button");
    b.id = "autovoice"; b.type = "button"; b.className = "icon-btn auto-btn";
    const paint = () => {
      b.innerHTML = `🗣️ <span>${t("voice.auto")}</span>`;
      b.classList.toggle("off", !Voice.auto);
      b.setAttribute("aria-pressed", String(Voice.auto));
      b.setAttribute("aria-label", t(Voice.auto ? "voice.autoOn" : "voice.autoOff", { name: (Character.get() || {}).name || "" }));
      b.title = b.getAttribute("aria-label");
    };
    b.onclick = () => { Voice.setAuto(!Voice.auto); paint(); Sfx.click(); toast(b.getAttribute("aria-label")); };
    paint();
    soundBtn.before(b);
  }

  /* ---------- credit: who creates the course (course.js → creator, repo) ---------- */
  function addCredit() {
    const c = COURSE.creator;
    if (!c) return;
    if (!document.querySelector('meta[name="author"]')) {
      const m = document.createElement("meta"); m.name = "author"; m.content = c.name; document.head.appendChild(m);
    }
    const main = document.querySelector("main");
    if (!main || document.querySelector(".site-foot") || !i18n.has("credit.line")) return;
    const f = document.createElement("footer");
    f.className = "site-foot";
    f.innerHTML = t("credit.line", {
      creator: `<a href="${c.url}" target="_blank" rel="noopener">${c.name}</a>`,
      github: COURSE.repo ? `<a href="${COURSE.repo}" target="_blank" rel="noopener">GitHub</a>` : "GitHub"
    });
    main.after(f);
  }

  /* ---------- characters ----------
     characters/<id>/character.js calls Quest.character("<id>", def). Two kinds:
       { kind: "svg", name, svg() → markup }  drawn in code; moods shown by CSS on [data-mood]
       { kind: "sprite", name, moods: { happy: "happy.webp", wow: …, think, oops, proud } } one image per mood
     Moods: happy, talk (while speaking), wow, think, oops, proud. Reactions: "jump", "shock". */
  const characters = {};
  const Character = {
    register(id, def) { characters[id] = Object.assign({ id, kind: "svg" }, def); },
    get(id) { return characters[id || COURSE.character]; },
    mount(el, mood, id) {
      const c = this.get(id);
      if (!c) return el;
      el.classList.add("char", `char-${c.id}`, `char-${c.kind}`);
      if (c.kind === "sprite") {
        const dir = `${ROOT}characters/${c.id}/`;
        el.innerHTML = `<img alt="${c.name}" src="${dir}${c.moods.happy}">`;
        el._sprite = m => { el.firstChild.src = dir + (c.moods[m] || c.moods.happy); };
      } else {
        el.innerHTML = c.svg();
      }
      this.mood(el, mood || "happy");
      return el;
    },
    mood(el, m) {
      el.dataset.mood = m;
      if (el._sprite && m !== "talk") el._sprite(m);
    },
    react(el, name) {
      el.classList.remove(name); void el.offsetWidth; el.classList.add(name);
      setTimeout(() => el.classList.remove(name), 1900);
    }
  };

  /* ---------- speech bubble with typewriter ---------- */
  function tokenize(html) {
    const tokens = []; const re = /(<[^>]+>|&[a-z#0-9]+;|[\s\S])/gi; let m;
    while ((m = re.exec(html))) tokens.push(m[0]);
    return tokens;
  }

  class Guide {
    constructor(root, characterId) {
      this.root = root;
      this.charEl = root.querySelector("[data-char]");
      if (!this.charEl.querySelector("svg, img")) Character.mount(this.charEl, "happy", characterId);
      this.bubble = root.querySelector(".bubble");
      this.bubble.setAttribute("aria-live", "polite");
      this.timer = null;
      this.voiceText = null; this.voiceBtn = null; this.played = false;
      Voice.listeners.add((state, text) => { if (this.voiceBtn && text === this.voiceText) this.paintVoice(state); });
    }
    react(name) { Character.react(this.charEl, name); }
    mood(m) { Character.mood(this.charEl, m); }
    /* the little voice button in the bubble: ▶ Listen → 🔊 (playing, tap to stop) → 🔁 Replay */
    paintVoice(state) {
      const b = this.voiceBtn; if (!b) return;
      if (state === "error") { b.remove(); this.voiceBtn = null; return; } // clip not found: text only
      if (state === "playing") this.played = true;
      const playing = state === "playing";
      b.classList.toggle("playing", playing);
      b.innerHTML = playing ? "🔊" : this.played ? t("voice.replay") : t("voice.listen");
      b.setAttribute("aria-label", playing ? t("voice.stop") : this.played ? t("voice.replay") : t("voice.listen"));
    }
    /* lines: a string, {t, mood}, or an array of them. Resolves once the last line is shown. */
    say(lines, opts = {}) {
      clearInterval(this.timer);
      const list = (Array.isArray(lines) ? lines : [lines]).map(l => typeof l === "string" ? { t: l } : l);
      let idx = 0;
      return new Promise(resolve => {
        const show = () => {
          const line = list[idx];
          const tokens = tokenize(line.t);
          let n = 0; let finished = false;
          const textEl = document.createElement("span");
          this.bubble.innerHTML = ""; this.bubble.appendChild(textEl);
          this.mood("talk");
          // voice: a button to listen/replay, and autoplay when AUTO is on
          this.voiceBtn = null; this.played = false;
          this.voiceText = Voice.has(line.t) ? line.t : null;
          if (this.voiceText) {
            const vb = document.createElement("button");
            vb.type = "button"; vb.className = "voice-btn";
            vb.onclick = (ev) => {
              ev.stopPropagation();
              if (Voice.current && Voice.text === line.t) Voice.stop(); else Voice.play(line.t);
            };
            this.voiceBtn = vb;
            this.bubble.appendChild(vb);
            this.paintVoice("idle");
          }
          // with a voice clip playing, type along with the voice instead of at a fixed speed
          const secs = this.voiceText && Voice.auto ? Voice.play(line.t) : 0;
          const speed = secs ? Math.max(12, Math.min(70, (secs * 1000 * 0.9) / tokens.length)) : (opts.speed || 22);
          const finish = () => {
            if (finished) return; finished = true;
            clearInterval(this.timer);
            textEl.innerHTML = line.t + " ";
            this.mood(line.mood || "happy");
            if (idx < list.length - 1) {
              const b = document.createElement("button");
              b.className = "next-line"; b.type = "button"; b.innerHTML = t("btn.nextLine");
              b.onclick = (ev) => { ev.stopPropagation(); Sfx.click(); idx++; show(); };
              this.bubble.appendChild(document.createElement("br"));
              this.bubble.appendChild(b);
            } else {
              this.bubble.onclick = null;
              resolve();
            }
          };
          this.bubble.onclick = () => { if (!finished) finish(); };
          this.timer = setInterval(() => {
            n += 1;
            textEl.innerHTML = tokens.slice(0, n).join("") + '<span class="caret"></span>';
            if (n >= tokens.length) finish();
          }, speed);
        };
        show();
      });
    }
  }
  const guideHTML = () => `<div class="guide"><div data-char></div><div class="bubble"></div></div>`;

  /* ---------- sound (WebAudio, no files) ---------- */
  let actx = null;
  let muted = setting.get("muted", false);
  function tone(freq, dur, type = "sine", vol = .12, when = 0) {
    if (muted) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const tt = actx.currentTime + when;
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, tt);
      g.gain.setValueAtTime(vol, tt); g.gain.exponentialRampToValueAtTime(.0001, tt + dur);
      o.connect(g).connect(actx.destination); o.start(tt); o.stop(tt + dur + .02);
    } catch (e) { /* no audio */ }
  }
  const Sfx = {
    tone,
    click() { tone(660, .07, "triangle", .08); },
    pop() { tone(880, .09, "sine", .1); tone(1320, .08, "sine", .06, .05); },
    snap() { tone(240, .05, "square", .06); tone(480, .05, "square", .05, .04); },
    ding() { [523, 659, 784].forEach((f, i) => tone(f, .35, "sine", .1, i * .09)); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .3, "triangle", .1, i * .11)); },
    zap() { tone(120, .35, "sawtooth", .12); tone(90, .4, "square", .06, .05); },
    wrong() { tone(300, .15, "triangle", .1); tone(220, .25, "triangle", .1, .12); },
    get muted() { return muted; },
    toggle() { muted = !muted; setting.set("muted", muted); return muted; }
  };
  function soundButton(btn) {
    const paint = () => { btn.textContent = Sfx.muted ? "🔇" : "🔊"; btn.setAttribute("aria-label", t(Sfx.muted ? "sound.off" : "sound.on")); };
    paint(); btn.onclick = () => { if (Sfx.toggle()) Voice.stop(); paint(); Sfx.click(); };
  }

  /* ---------- progress (per course; course.legacyStorage reads an older prefix until the first save) ---------- */
  const Progress = {
    all() {
      const p = store.get(courseKey("progress"), null);
      if (p) return p;
      return COURSE.legacyStorage ? store.get(`${COURSE.legacyStorage}.progress`, {}) : {};
    },
    isDone(id) { return !!this.all()[id]; },
    complete(id) { const p = this.all(); p[id] = p[id] || Date.now(); store.set(courseKey("progress"), p); }
  };

  /* ---------- scenes flow ----------
     Navigation for grown-ups and returning kids: the progress dots are clickable, every step has a
     discreet "Skip ›", and the page remembers the last step and offers "Resume" on the next visit. */
  class Flow {
    constructor(scenes, dotsEl, handlers = {}, key) {
      this.scenes = [...scenes]; this.dotsEl = dotsEl; this.handlers = handlers; this.i = -1;
      this.key = courseKey("step." + (key || location.pathname.replace(/^.*\//, "")));
      if (dotsEl) {
        dotsEl.innerHTML = this.scenes.map((_, k) => `<button type="button" data-step="${k}" aria-label="${t("nav.step", { n: k + 1 })}" title="${t("nav.step", { n: k + 1 })}"></button>`).join("");
        dotsEl.addEventListener("click", e => { const b = e.target.closest("[data-step]"); if (b) { Sfx.click(); this.jump(+b.dataset.step); } });
      }
      // a discreet skip in every step except the last
      this.scenes.slice(0, -1).forEach(s => {
        const row = s.querySelector(".continue-row"); if (!row) return;
        const b = document.createElement("button");
        b.type = "button"; b.className = "skip-step"; b.textContent = t("nav.skip");
        b.onclick = () => { Sfx.click(); this.jump(this.i + 1); };
        row.prepend(b);
      });
      document.addEventListener("click", (e) => {
        const b = e.target.closest("[data-next]");
        if (b && !b.disabled) { Sfx.click(); this.next(); }
      });
      this.resumeAt = store.get(this.key, 0);
    }
    /* jump to any step, unlocking it (used by dots, skip and resume) */
    jump(i) {
      if (i < 0 || i >= this.scenes.length) return;
      this.unlock(this.scenes[Math.max(0, i - 1)].id);
      this.go(i);
    }
    go(i) {
      if (i < 0 || i >= this.scenes.length) return;
      Voice.stop();
      const prev = this.scenes[this.i];
      if (prev && this.handlers.leave) this.handlers.leave(prev);
      this.scenes.forEach((s, k) => s.classList.toggle("active", k === i));
      this.i = i;
      if (this.dotsEl) [...this.dotsEl.children].forEach((d, k) => { d.className = k < i ? "done" : k === i ? "now" : ""; });
      // remember where we are (the last step means "finished": start fresh next time)
      store.set(this.key, i < this.scenes.length - 1 ? i : 0);
      this.offerResume();
      window.scrollTo({ top: 0, behavior: "smooth" });
      const h = this.handlers[this.scenes[i].id]; if (h) h(this.scenes[i]);
    }
    offerResume() {
      let pill = document.querySelector(".resume-pill");
      const show = this.i === 0 && this.resumeAt > 0 && this.resumeAt < this.scenes.length - 1;
      if (!show) { if (pill) pill.remove(); return; }
      if (pill) return;
      pill = document.createElement("button");
      pill.type = "button"; pill.className = "resume-pill";
      pill.textContent = t("nav.resume", { n: this.resumeAt + 1 });
      pill.onclick = () => { Sfx.click(); const at = this.resumeAt; this.resumeAt = 0; this.jump(at); };
      document.querySelector("main").prepend(pill);
    }
    next() { this.go(this.i + 1); }
    unlock(sceneId) { document.getElementById(sceneId).querySelectorAll("[data-next]").forEach(b => b.disabled = false); }
  }

  /* ---------- toast, confetti, background effect ---------- */
  function toast(msg, ms = 2200) {
    let el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._h); el._h = setTimeout(() => el.classList.remove("show"), ms);
  }

  function confetti() {
    const c = document.createElement("canvas"); c.id = "confetti"; document.body.appendChild(c);
    const g = c.getContext("2d"); const W = c.width = innerWidth, H = c.height = innerHeight;
    const css = getComputedStyle(document.documentElement);
    const colors = ["--accent", "--hot", "--good", "--sky", "--glow"].map(v => css.getPropertyValue(v).trim() || "#ffd23a").concat("#ffffff");
    const parts = Array.from({ length: 160 }, () => ({
      x: W / 2, y: H / 3, vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 4,
      s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[(Math.random() * colors.length) | 0]
    }));
    let f = 0;
    (function frame() {
      g.clearRect(0, 0, W, H);
      parts.forEach(p => {
        p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore();
      });
      if (++f < 200) requestAnimationFrame(frame); else c.remove();
    })();
  }

  /* Floating particles behind the page; the theme decides what they look like (bubbles, sand, clouds…). */
  function fx(n = 18) {
    if (!COURSE.fx || document.querySelector(".fx")) return;
    const wrap = document.createElement("div"); wrap.className = `fx fx-${COURSE.fx}`; wrap.setAttribute("aria-hidden", "true");
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span"); const size = 6 + Math.random() * 22;
      s.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${10 + Math.random() * 16}s;animation-delay:${-Math.random() * 20}s;--drift:${(Math.random() - .5) * 80}px`;
      wrap.appendChild(s);
    }
    document.body.prepend(wrap);
  }

  /* ---------- badge ---------- */
  let badgeId = 0;
  function badgeSVG(inner, label, color = "#e3463b") {
    const id = "bdg" + (++badgeId);
    return `<svg class="badge" viewBox="0 0 240 240" role="img" aria-label="${label}">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23a"/><stop offset="1" stop-color="#e09a00"/></linearGradient></defs>
      <path d="M120 8 L145 30 L178 24 L186 57 L216 72 L204 104 L222 132 L196 152 L196 186 L163 190 L144 218 L120 200 L96 218 L77 190 L44 186 L44 152 L18 132 L36 104 L24 72 L54 57 L62 24 L95 30Z" fill="url(#${id})" stroke="#fff" stroke-width="5"/>
      <circle cx="120" cy="118" r="70" fill="var(--badge-bg, #0b3a5c)"/>
      ${inner}
      <path d="M12 184 H228 L218 200 L228 216 H12 L22 200Z" fill="${color}" stroke="#fff" stroke-width="3"/>
      <text x="120" y="205" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="${label.length > 18 ? 12 : 14}" fill="#fff">${label.toUpperCase()}</text>
    </svg>`;
  }

  /* ---------- checklist: big tick boxes, calls onAll when every box is ticked ---------- */
  function checklist(ul, steps, onAll) {
    ul.innerHTML = steps.map((s, i) => `<li><label><input type="checkbox"><span class="num">${i + 1}</span><span>${s}</span></label></li>`).join("");
    const boxes = [...ul.querySelectorAll("input")];
    let fired = false;
    boxes.forEach(b => b.addEventListener("change", () => {
      Sfx.pop();
      if (!fired && boxes.every(x => x.checked)) { fired = true; onAll(); }
    }));
  }

  /* ---------- mystery question: predict → test → reveal ----------
     Scene needs: .opts, .reveal.test-step with .show-me, .reveal.answer */
  function mystery(cfg) {
    const { scene, prefix, opts, correct, guide } = cfg;
    const box = scene.querySelector(".opts");
    box.innerHTML = opts.map(([k, em]) => `<button class="opt" data-a="${k}" type="button"><span class="em">${em}</span>${t(`${prefix}.opts.${k}`)}</button>`).join("");
    let picked = null;
    box.addEventListener("click", e => {
      const o = e.target.closest(".opt"); if (!o || picked) return;
      picked = o.dataset.a; o.classList.add("picked"); Sfx.click();
      guide.say(t("mystery.guess"));
      scene.querySelector(".test-step").classList.add("show");
    });
    scene.querySelector(".show-me").onclick = () => {
      Sfx.click();
      scene.querySelector(".answer").classList.add("show");
      box.querySelector(`[data-a="${correct}"]`).classList.add("right");
      if (cfg.onReveal) cfg.onReveal();
      setTimeout(() => {
        Sfx[picked === correct ? "ding" : "wrong"]();
        guide.say(t(picked === correct ? "mystery.right" : "mystery.surprise"));
        cfg.onDone();
      }, cfg.delay || 600);
    };
  }

  /* ---------- art registry: named SVG drawings in a 140×110 box (courses add their own) ---------- */
  const ART = {};
  const Art = {
    add(map) { Object.assign(ART, map); },
    has(name) { return name in ART; },
    raw(name) { const a = ART[name]; return typeof a === "function" ? a() : (a || ""); },
    svg(name, cls = "") {
      return `<svg class="${cls}" viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${this.raw(name)}</svg>`;
    },
    /* Image objects for canvas stamps */
    _cache: {},
    image(name) {
      if (!this._cache[name]) {
        this._cache[name] = new Promise(res => {
          const img = new Image();
          img.onload = () => res(img); img.onerror = () => res(null);
          img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(this.svg(name).replace("<svg ", '<svg width="280" height="220" '));
        });
      }
      return this._cache[name];
    },
    get names() { return Object.keys(ART); }
  };

  /* ---------- widgets: interactive pieces a scene can host ----------
     Quest.widget("name", { mount(el, config, ctx) { …; return { enter() {} } } })  (see core/scenes.js) */
  const widgets = {};
  function widget(name, def) { widgets[name] = def; }

  window.Quest = {
    ROOT, get conf() { return COURSE; }, course, i18n, t, ready, loadScript, loadStyle, scriptURL,
    character: (id, def) => Character.register(id, def), Character, Guide, guideHTML,
    Voice, voiceId, Sfx, Progress, Flow, toast, confetti, fx, badgeSVG, checklist, mystery,
    Art, widget, widgets, store, setting, courseKey
  };
  window.Art = Art;      // drawings are shared by widgets and the drawing pad
})();
