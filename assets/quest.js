/* Pulpo's Power Quests — shared helpers:
   i18n, Pulpo, speech bubbles, sound, progress, scenes, toast, confetti, badges. */
(function () {
  "use strict";

  /* ---------- safe storage ---------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ } }
  };

  /* ---------- i18n ----------
     Strings live in i18n/<lang>/<name>.js, each calling Quest.i18n.add("<lang>", {...}).
     English is always loaded as the fallback. */
  const LANGS = { en: "EN", fr: "FR", de: "DE" };
  const BASE = ((document.currentScript && document.currentScript.src) || "").replace(/assets\/quest\.js.*$/, "");
  const dicts = {};

  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS[q]) { store.set("pulpo.lang", q); return q; }
    const saved = store.get("pulpo.lang", null);
    if (saved && LANGS[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS[nav] ? nav : "en";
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
    langs: LANGS,
    lang: detectLang(),
    add(lang, dict) { merge(dicts[lang] = dicts[lang] || {}, dict); },
    t(key, vars) {
      let v = lookup(dicts[this.lang] || {}, key);
      if (v === undefined) v = lookup(dicts.en || {}, key);
      if (v === undefined) { console.warn("[i18n] missing:", key); return key; }
      return vars ? fill(v, vars) : v;
    },
    apply(root = document) {
      root.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = this.t(el.dataset.i18n); });
      root.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", this.t(el.dataset.i18nAria)));
      root.querySelectorAll("[data-i18n-title]").forEach(el => el.setAttribute("title", this.t(el.dataset.i18nTitle)));
    },
    setLang(lang) {
      store.set("pulpo.lang", lang);
      const u = new URL(location.href); u.searchParams.delete("lang");
      location.href = u.toString();
    }
  };
  const t = (k, v) => i18n.t(k, v);

  function loadScript(src) {
    return new Promise(resolve => {
      const s = document.createElement("script");
      s.src = src; s.onload = resolve; s.onerror = () => { console.warn("[i18n] could not load", src); resolve(); };
      document.head.appendChild(s);
    });
  }

  /* Load string files, translate the page, and mount the shared top-bar controls. */
  async function ready(names, opts = {}) {
    const langs = i18n.lang === "en" ? ["en"] : ["en", i18n.lang];
    await Promise.all([...names.flatMap(n => langs.map(l => loadScript(`${BASE}i18n/${l}/${n}.js`))), Voice.load()]);
    document.documentElement.lang = i18n.lang;
    i18n.apply();
    if (opts.title) document.title = t(opts.title);
    const ls = document.getElementById("lang");
    if (ls) {
      ls.className = "lang-switch";
      ls.innerHTML = Object.entries(LANGS).map(([k, label]) =>
        `<button type="button" data-lang="${k}" class="${k === i18n.lang ? "on" : ""}" aria-pressed="${k === i18n.lang}">${label}</button>`).join("");
      ls.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b && b.dataset.lang !== i18n.lang) i18n.setLang(b.dataset.lang); });
    }
    const snd = document.getElementById("sound");
    if (snd) { soundButton(snd); autoButton(snd); }
    addCredit();
    bubbles();
    document.body.classList.add("i18n-ready");
  }

  /* ---------- Pulpo's voice: pre-recorded clips from tools/voice/generate.py ----------
     audio/<lang>/manifest.json maps voiceId → seconds. No manifest (or file://) → silent, as before. */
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
    manifest: {}, current: null, text: null, listeners: new Set(),
    auto: store.get("pulpo.autovoice", true),   // read every line aloud automatically
    get available() { return Object.keys(this.manifest).length > 0; },
    async load() {
      try {
        const r = await fetch(`${BASE}audio/${i18n.lang}/manifest.json`, { cache: "no-cache" });
        if (r.ok) this.manifest = await r.json();
      } catch (e) { /* offline or file:// — no voice */ }
    },
    has(text) { return !!this.manifest[voiceId(i18n.lang, text)]; },
    emit(state) { this.listeners.forEach(fn => fn(state, this.text)); }, // playing | ended | stopped | blocked
    /* plays the clip for this text if there is one; returns its length in seconds (0 if none) */
    play(text) {
      this.stop();
      const id = voiceId(i18n.lang, text), secs = this.manifest[id];
      if (!secs || Sfx.muted) return 0;
      const a = new Audio(`${BASE}audio/${i18n.lang}/${id}.mp3`);
      this.current = a; this.text = text;
      a.onended = () => { if (this.current === a) { this.current = null; this.emit("ended"); } };
      a.play().then(() => { if (this.current === a) this.emit("playing"); }).catch(() => {
        // Browsers block sound on a fresh page until the first tap: play as soon as there is one.
        if (this.current !== a) return;
        this.emit("blocked");
        const unlock = () => { if (this.current === a) a.play().then(() => this.emit("playing")).catch(() => {}); };
        document.addEventListener("pointerdown", unlock, { once: true, capture: true });
      });
      return secs;
    },
    stop() { if (this.current) { const a = this.current; this.current = null; a.pause(); this.emit("stopped"); } },
    setAuto(on) { this.auto = on; store.set("pulpo.autovoice", on); if (!on) this.stop(); }
  };

  /* AUTO toggle next to the speaker icon (only on pages that have voice clips) */
  function autoButton(soundBtn) {
    if (!Voice.available || document.getElementById("autovoice")) return;
    const b = document.createElement("button");
    b.id = "autovoice"; b.type = "button"; b.className = "icon-btn auto-btn";
    const paint = () => {
      b.innerHTML = `🗣️ <span>${t("voice.auto")}</span>`;
      b.classList.toggle("off", !Voice.auto);
      b.setAttribute("aria-pressed", String(Voice.auto));
      b.setAttribute("aria-label", t(Voice.auto ? "voice.autoOn" : "voice.autoOff"));
      b.title = b.getAttribute("aria-label");
    };
    b.onclick = () => { Voice.setAuto(!Voice.auto); paint(); Sfx.click(); toast(t(Voice.auto ? "voice.autoOn" : "voice.autoOff")); };
    paint();
    soundBtn.before(b);
  }

  /* ---------- credit: wonderfull.ch creates and maintains this project ---------- */
  const CREATOR = { name: "wonderfull.ch", url: "https://wonderfull.ch" };
  const REPO = "https://github.com/vladounet/pulpo-power-quests";
  function addCredit() {
    if (!document.querySelector('meta[name="author"]')) {
      const m = document.createElement("meta"); m.name = "author"; m.content = CREATOR.name; document.head.appendChild(m);
    }
    const main = document.querySelector("main");
    if (!main || document.querySelector(".site-foot")) return;
    const f = document.createElement("footer");
    f.className = "site-foot";
    f.innerHTML = t("credit.line", {
      creator: `<a href="${CREATOR.url}" target="_blank" rel="noopener">${CREATOR.name}</a>`,
      github: `<a href="${REPO}" target="_blank" rel="noopener">GitHub</a>`
    });
    main.after(f);
  }

  /* ---------- Pulpo SVG ---------- */
  let uid = 0;
  function armPaths() {
    // 8 arms fanning out from under the head, tips curling up like the plush
    const out = [];
    const angles = [172, 150, 128, 106, 74, 52, 30, 8];
    angles.forEach((deg, i) => {
      const a = deg * Math.PI / 180;
      const dx = Math.cos(a), dy = Math.sin(a);
      const px = -dy, py = dx;
      const bx = 74 + i * 7.4, by = 116;
      const L = 62 + (i === 0 || i === 7 ? -4 : 0) + (i === 3 || i === 4 ? 10 : 0);
      const w = (i % 2 ? 1 : -1) * 10;
      const c1 = [bx + dx * L * .35 + px * w, by + dy * L * .35 + py * w];
      const c2 = [bx + dx * L * .72 - px * w, by + dy * L * .72 - py * w];
      const e = [bx + dx * L, by + dy * L];
      const curlDir = dx >= 0 ? 1 : -1;
      const tc = [e[0] + dx * 16, e[1] + dy * 10 - 4];
      const tip = [e[0] + dx * 10 - curlDir * 2, e[1] - 12];
      out.push({ d: `M${bx} ${by} C${c1} ${c2} ${e} Q${tc} ${tip}`, bx, by, i });
    });
    return out;
  }

  function pulpoSVG() {
    const id = "p" + (++uid);
    const arms = armPaths().map(({ d, bx, by, i }) =>
      `<g class="arm" style="transform-origin:${bx}px ${by}px;--w:${i % 2 ? 5 : -5}deg;animation-delay:${(i * .23).toFixed(2)}s">
        <path d="${d}" stroke="#f7e3a8" stroke-width="17" fill="none" stroke-linecap="round"/>
        <path d="${d}" transform="translate(0,-2.5)" stroke="url(#${id}g)" stroke-width="12.5" fill="none" stroke-linecap="round"/>
      </g>`).join("");
    return `
<svg viewBox="0 0 200 190" role="img" aria-label="Pulpo">
  <defs>
    <radialGradient id="${id}g" cx="40%" cy="30%" r="75%">
      <stop offset="0" stop-color="#ffd23a"/><stop offset=".7" stop-color="#f6b90b"/><stop offset="1" stop-color="#d99a00"/>
    </radialGradient>
  </defs>
  <g class="ink">
    <circle cx="100" cy="150" r="26" fill="#2a1747"/><circle cx="74" cy="140" r="16" fill="#3a2160"/>
    <circle cx="128" cy="142" r="18" fill="#2a1747"/><circle cx="104" cy="122" r="14" fill="#3a2160"/>
  </g>
  <g class="body-bob">
    ${arms}
    <ellipse cx="100" cy="104" rx="35" ry="20" fill="url(#${id}g)"/>
    <ellipse cx="100" cy="66" rx="44" ry="49" fill="url(#${id}g)"/>
    <ellipse cx="84" cy="44" rx="11" ry="16" fill="#fff" opacity=".35" transform="rotate(-20 84 44)"/>
    <ellipse cx="73" cy="110" rx="7" ry="4" fill="#ff8a6b" opacity=".45"/>
    <ellipse cx="127" cy="110" rx="7" ry="4" fill="#ff8a6b" opacity=".45"/>
    <g>
      <circle cx="84" cy="98" r="8.5" fill="#fff" stroke="#c98d00" stroke-width="1"/>
      <circle cx="116" cy="98" r="8.5" fill="#fff" stroke="#c98d00" stroke-width="1"/>
      <g class="pupil"><circle cx="85" cy="99" r="4.8" fill="#16161a"/><circle cx="117" cy="99" r="4.8" fill="#16161a"/>
        <circle cx="86.6" cy="97.2" r="1.6" fill="#fff"/><circle cx="118.6" cy="97.2" r="1.6" fill="#fff"/></g>
      <ellipse class="lid" cx="84" cy="98" rx="9" ry="9" fill="#e8a900"/>
      <ellipse class="lid" cx="116" cy="98" rx="9" ry="9" fill="#e8a900"/>
    </g>
    <g fill="none" stroke="#7a3d0c" stroke-width="2.6" stroke-linecap="round">
      <path class="mood m-happy" d="M93 112 Q100 119 107 112"/>
      <ellipse class="mood m-talk" cx="100" cy="114" rx="5" ry="4" fill="#7a2e12" stroke="none"/>
      <g class="mood m-wow"><ellipse cx="100" cy="115" rx="4.5" ry="5.5" fill="#7a2e12" stroke="none"/>
        <path d="M76 84 Q84 79 91 83"/><path d="M109 83 Q116 79 124 84"/></g>
      <g class="mood m-think"><path d="M94 115 q3 -3 6 0 t6 0"/><path d="M108 85 Q116 80 124 85"/></g>
      <g class="mood m-oops"><path d="M93 116 q3.5 -4 7 0 t7 0"/><path d="M138 70 q4 8 0 11 q-4 -3 0 -11" fill="#9fe0ff" stroke="#5bb6e0" stroke-width="1.2"/></g>
      <g class="mood m-proud"><path d="M91 110 Q100 123 109 110 Z" fill="#7a2e12"/><path d="M76 86 Q84 81 91 85"/><path d="M109 85 Q116 81 124 86"/></g>
    </g>
  </g>
</svg>`;
  }

  const Pulpo = {
    mount(el, mood) {
      el.classList.add("pulpo");
      el.innerHTML = pulpoSVG();
      el.dataset.mood = mood || "happy";
      return el;
    },
    mood(el, mood) { el.dataset.mood = mood; },
    ink(el) {
      el.classList.remove("inking"); void el.offsetWidth; el.classList.add("inking");
      setTimeout(() => el.classList.remove("inking"), 1900);
    },
    jump(el) {
      el.classList.remove("jump"); void el.offsetWidth; el.classList.add("jump");
      setTimeout(() => el.classList.remove("jump"), 1900);
    }
  };

  /* ---------- speech bubble with typewriter ---------- */
  function tokenize(html) {
    const tokens = []; const re = /(<[^>]+>|&[a-z#0-9]+;|[\s\S])/gi; let m;
    while ((m = re.exec(html))) tokens.push(m[0]);
    return tokens;
  }

  class Guide {
    constructor(root) {
      this.root = root;
      this.pulpoEl = root.querySelector("[data-pulpo]");
      if (!this.pulpoEl.querySelector("svg")) Pulpo.mount(this.pulpoEl, "happy");
      this.bubble = root.querySelector(".bubble");
      this.bubble.setAttribute("aria-live", "polite");
      this.timer = null;
      this.voiceText = null; this.voiceBtn = null; this.played = false;
      Voice.listeners.add((state, text) => { if (this.voiceBtn && text === this.voiceText) this.paintVoice(state); });
    }
    /* the little voice button in the bubble: ▶ Listen → 🔊 (playing, tap to stop) → 🔁 Replay */
    paintVoice(state) {
      const b = this.voiceBtn; if (!b) return;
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
          Pulpo.mood(this.pulpoEl, "talk");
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
            Pulpo.mood(this.pulpoEl, line.mood || "happy");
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

  /* Mount a Pulpo + Guide in every .scene that has a .guide */
  function guidesFor(root = document) {
    const out = {};
    root.querySelectorAll(".scene").forEach(s => { const g = s.querySelector(".guide"); if (g) out[s.id] = new Guide(g); });
    return out;
  }

  /* ---------- sound (WebAudio, no files) ---------- */
  let actx = null;
  let muted = store.get("pulpo.muted", false);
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
    click() { tone(660, .07, "triangle", .08); },
    pop() { tone(880, .09, "sine", .1); tone(1320, .08, "sine", .06, .05); },
    snap() { tone(240, .05, "square", .06); tone(480, .05, "square", .05, .04); },
    ding() { [523, 659, 784].forEach((f, i) => tone(f, .35, "sine", .1, i * .09)); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .3, "triangle", .1, i * .11)); },
    zap() { tone(120, .35, "sawtooth", .12); tone(90, .4, "square", .06, .05); },
    wrong() { tone(300, .15, "triangle", .1); tone(220, .25, "triangle", .1, .12); },
    get muted() { return muted; },
    toggle() { muted = !muted; store.set("pulpo.muted", muted); return muted; }
  };
  function soundButton(btn) {
    const paint = () => { btn.textContent = Sfx.muted ? "🔇" : "🔊"; btn.setAttribute("aria-label", t(Sfx.muted ? "sound.off" : "sound.on")); };
    paint(); btn.onclick = () => { if (Sfx.toggle()) Voice.stop(); paint(); Sfx.click(); };
  }

  /* ---------- progress ---------- */
  const Progress = {
    all() { return store.get("pulpo.progress", {}); },
    isDone(id) { return !!this.all()[id]; },
    complete(id) { const p = this.all(); p[id] = Date.now(); store.set("pulpo.progress", p); }
  };

  /* ---------- scenes ---------- */
  /* Scenes of a mission. Navigation for grown-ups and returning kids:
     the progress dots are clickable, every step has a discreet "Skip ›",
     and the page remembers the last step and offers "Resume" on the next visit. */
  class Flow {
    constructor(scenes, dotsEl, handlers = {}) {
      this.scenes = [...scenes]; this.dotsEl = dotsEl; this.handlers = handlers; this.i = -1;
      this.key = "pulpo.step." + location.pathname.replace(/^.*\//, "");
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

  /* ---------- toast, confetti, bubbles ---------- */
  function toast(msg, ms = 2200) {
    let el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._h); el._h = setTimeout(() => el.classList.remove("show"), ms);
  }

  function confetti() {
    const c = document.createElement("canvas"); c.id = "confetti"; document.body.appendChild(c);
    const g = c.getContext("2d"); const W = c.width = innerWidth, H = c.height = innerHeight;
    const colors = ["#f6b90b", "#ff7a59", "#5fd38d", "#7cc8ff", "#ffffff", "#ffe46b"];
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

  function bubbles(n = 18) {
    if (document.querySelector(".bubbles")) return;
    const wrap = document.createElement("div"); wrap.className = "bubbles"; wrap.setAttribute("aria-hidden", "true");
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
      <circle cx="120" cy="118" r="70" fill="#0b3a5c"/>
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

  window.Quest = { i18n, t, ready, Pulpo, Guide, guidesFor, Sfx, Progress, Flow, toast, confetti, bubbles, badgeSVG, checklist, mystery, store };
})();
