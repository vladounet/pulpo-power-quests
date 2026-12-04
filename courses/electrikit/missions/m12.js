/* Mission 12 · The Dimmer Dial — resistance; the rheostat as a dimmer. Texts: i18n/<lang>/m12.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const INK = `stroke="#1d2b3a" stroke-width="4" stroke-linecap="round" fill="none"`;

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "m12.rheo": `<path d="M10 55 H36 M104 55 H130" ${INK}/><rect x="36" y="40" width="68" height="30" rx="2" ${INK}/>
      <path d="M30 88 L106 22" ${INK}/><path d="M106 22 l-16 2 M106 22 l-3 15" ${INK}/>`,
    "m12.dial": `<circle cx="70" cy="58" r="40" fill="#f6b90b" stroke="#b88a00" stroke-width="4"/><circle cx="70" cy="58" r="26" fill="#ffd23a"/>
      <path d="M70 58 L92 36" stroke="#1d2b3a" stroke-width="6" stroke-linecap="round"/>
      <path d="M22 96 A52 52 0 0 1 118 96" fill="none" stroke="#7cc8ff" stroke-width="5" stroke-dasharray="3 7" stroke-linecap="round"/>`,
    "m12.slide": `<path d="M18 100 V20 M38 100 V20 M18 40 H38 M18 64 H38 M18 88 H38" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>
      <path d="M38 22 Q90 30 126 100" fill="none" stroke="#3fa9f5" stroke-width="14" stroke-linecap="round"/>
      <circle cx="68" cy="30" r="8" fill="#ff9a59"/><circle cx="98" cy="54" r="8" fill="#5fd38d"/>`
  });

  /* Pulpo's bedroom in the Snooze Grotto: a shell bed and a lamp. Dark: the lamp is a blinding glare.
     Lit: a soft, cosy glow and Pulpo fast asleep. */
  let artId = 0;
  const grotto = ({ lit } = {}) => {
    const id = "m12g" + (++artId);
    return `<svg viewBox="0 0 400 300" role="img" class="grotto${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m12.art.lit" : "m12.art.dark")}">
      <defs><radialGradient id="${id}"><stop offset="0" stop-color="${lit ? "#ffcf7a" : "#ffffff"}" stop-opacity="${lit ? ".75" : "1"}"/><stop offset="1" stop-color="${lit ? "#ffcf7a" : "#ffffff"}" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="300" rx="18" fill="${lit ? "#1b3f5e" : "#0b2c47"}"/>
      <path d="M0 0 H400 V40 Q330 70 300 40 Q250 90 200 50 Q140 90 100 44 Q60 76 0 50Z" fill="#4a3b5c"/>
      <circle cx="70" cy="100" r="30" fill="#0b2c47" stroke="#6b5a80" stroke-width="6"/><circle cx="62" cy="94" r="3" fill="#ffe46b"/><circle cx="80" cy="108" r="2" fill="#ffe46b"/>
      <path d="M0 262 Q100 246 200 256 T400 252 V300 H0Z" fill="#c9a86a"/>
      <circle class="halo" cx="300" cy="150" r="${lit ? 120 : 170}" fill="url(#${id})"/>
      <rect x="282" y="196" width="36" height="58" rx="4" fill="#8a5a2b"/>
      <path d="M298 196 V168" stroke="#9aa3ad" stroke-width="4"/>
      <path d="M278 170 L322 170 L310 138 L290 138Z" fill="${lit ? "#f7b267" : "#e9eff4"}" stroke="#9aa3ad" stroke-width="2"/>
      <circle class="bulb" cx="300" cy="176" r="8" fill="${lit ? "#ffcf7a" : "#ffffff"}"/>
      <path d="M90 250 Q90 196 170 196 Q250 196 250 250Z" fill="#f2c6a0" stroke="#d99a6c" stroke-width="4"/>
      <path d="M110 250 Q110 214 170 214 Q230 214 230 250" fill="none" stroke="#d99a6c" stroke-width="3" opacity=".6"/>
      <path d="M108 236 Q170 210 238 236 V250 H108Z" fill="#7cc8ff" opacity=".9"/>
      <g transform="translate(150 214)">
        <circle r="20" fill="#f6b90b"/>
        ${lit ? `<path d="M-10 -2 q4 4 8 0 M4 -2 q4 4 8 0" stroke="#1d2b3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
              : `<circle cx="-6" cy="-3" r="5" fill="#fff"/><circle cx="8" cy="-3" r="5" fill="#fff"/><circle cx="-6" cy="-3" r="2.4" fill="#111"/><circle cx="8" cy="-3" r="2.4" fill="#111"/>`}
      </g>
      ${lit ? `<g class="zzz" font-family="Baloo 2, sans-serif" font-weight="800" fill="#cfe8ff"><text x="176" y="180" font-size="18">z</text><text x="190" y="164" font-size="22">z</text><text x="206" y="144" font-size="28">Z</text></g>`
            : `<path class="glare" d="M300 150 L380 90 M300 150 L392 160 M300 150 L360 230 M300 150 L240 100" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
               <text x="180" y="150" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="20" fill="#ffd166">${Quest.t("m12.art.glare")}</text>`}
    </svg>`;
  };

  /* bulb brightness with the dimmer at a given level (0 = no resistance) and the switch closed */
  const bulbAt = (board, lv) => board.solve({ levels: { R: lv }, switches: { S: true } }).bulbs.L || 0;
  /* the dimmer really changes the bulb: it's in the same loop */
  const dimmable = board => { const hi = bulbAt(board, 0), lo = bulbAt(board, 1); return lo > LIT() && hi > 3 * lo; };
  /* the dimmer joined straight across the battery, with no bulb in between (nearly a short circuit) */
  const across = s => {
    const a = s.find("R.a"), b = s.find("R.b"), p = s.find("B.p"), n = s.find("B.n");
    return (a === p && b === n) || (a === n && b === p);
  };
  let seen = {};

  Quest.mission({
    id: "m12", n: 12,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .grotto .halo { transition: opacity .8s; }
      .grotto:not(.lit) .glare { animation: glare .9s ease-in-out infinite alternate; }
      @keyframes glare { to { opacity: .3; } }
      .grotto .zzz text { animation: zzz 2.4s ease-in-out infinite; }
      .grotto .zzz text:nth-child(2) { animation-delay: .4s; } .grotto .zzz text:nth-child(3) { animation-delay: .8s; }
      @keyframes zzz { 50% { opacity: .3; transform: translateY(-6px); } }
      .slidelab svg { width: 100%; height: auto; display: block; }
      .slidelab .row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 10px; }
      .slidelab .row strong { color: var(--on-bg-soft); }
      .slidelab .btn.ghost.on { background: var(--glow); color: var(--bg-deep); }
      .slidelab .legend { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px; }
      .slidelab .legend div { background: rgba(255,255,255,.1); border-radius: 14px; padding: 8px 10px; font-size: 15px; color: var(--on-bg); }
      @media (max-width: 640px) { .slidelab .legend { grid-template-columns: 1fr; } }`,
    art: { grotto },
    badge: {
      color: "#c77d2b", scene: "grotto",
      art: `<circle cx="120" cy="112" r="40" fill="#f6b90b" stroke="#fff" stroke-width="3"/><circle cx="120" cy="112" r="24" fill="#ffd23a"/>
        <path d="M120 112 L140 92" stroke="#1d2b3a" stroke-width="7" stroke-linecap="round"/>
        <path d="M72 150 A56 56 0 0 1 168 150" fill="none" stroke="#7cc8ff" stroke-width="5" stroke-dasharray="3 8" stroke-linecap="round"/>
        <path d="M150 64 a10 10 0 1 1 -8 -16 a8 8 0 0 0 8 16z" fill="#ffe46b"/>`
    },
    scenes: [
      { type: "story", art: "grotto" },
      { type: "widget", id: "slide", widget: "slide", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        nominal: 3, help: ["sim.help", "m12.play.helpDial"],
        levels: [
          { name: "m12.play.l1name", intro: "m12.play.l1intro", hint: "m12.play.hint1", win: "m12.play.l1win", check: "dial",
            parts: [
              { id: "B", type: "battery", x: 40, y: 330, cells: 2 },
              { id: "R", type: "rheo", x: 40, y: 90 },
              { id: "L", type: "bulb", x: 560, y: 330 }
            ] },
          { name: "m12.play.l2name", intro: "m12.play.l2intro", hint: "m12.play.hint2", win: "m12.play.l2win", check: "bedtime",
            parts: [
              { id: "B", type: "battery", x: 40, y: 330, cells: 2 },
              { id: "S", type: "switch", x: 330, y: 330 },
              { id: "R", type: "rheo", x: 40, y: 90 },
              { id: "L", type: "bulb", x: 580, y: 330 }
            ],
            load: { levels: { R: 0 } } }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["vanish", "🫥"], ["warm", "♨️"], ["back", "🔋"]], correct: "warm" },
      { type: "draw", stamps: ["m12.dial", "m12.rheo", "sym.lamp", "sym.battery", "sym.switchOpen", "m12.slide"] },
      { type: "badge" }
    ],

    hooks: {
      /* level 1: dimmer and bulb in one loop, then slide it to see both bright and dim */
      dial(s, board, api) {
        if (across(s)) { seen = {}; api.say("m12.play.noBulb"); return; }
        const b = s.bulbs.L || 0;
        if (!dimmable(board)) {
          seen = {};
          if (b > LIT()) api.say("m12.play.bypass");
          return;
        }
        if (b > 0.6) seen.bright = true;
        if (b > LIT() && b < 0.2) seen.dim = true;
        if (seen.bright && seen.dim) { api.win(); return; }
        api.say(seen.bright ? "m12.play.nowDim" : seen.dim ? "m12.play.nowBright" : "m12.play.glows");
      },
      /* level 2: a switch to turn it off, and the dimmer set to a soft night-light glow */
      bedtime(s, board, api) {
        if (across(s)) { api.say("m12.play.noBulb"); return; }
        if (!dimmable(board)) { if ((s.bulbs.L || 0) > LIT()) api.say("m12.play.bypass"); return; }
        const switchWorks = board.solve({ switches: { S: false } }).bulbs.L < LIT();
        if (!switchWorks) { api.say("sim.noswitch"); return; }
        if (!board.switches.S) { api.say("sim.closeit"); return; }
        const b = s.bulbs.L || 0;
        if (b > LIT() && b < 0.15) api.win();
        else if (b >= 0.15) api.say("m12.play.tooBright");
      }
    },

    widgets: {
      /* the water slide: same height, but the slide can be wide, medium or narrow */
      slide: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const WIDTH = { wide: 46, medium: 26, narrow: 10 }, RATE = { wide: 4, medium: 2, narrow: 1 };
          const COLORS = ["#ff9a59", "#5fd38d", "#c77dff", "#ff6b9a", "#7cc8ff", "#ffe14d"];
          let size = "medium", kids = [], clock = 0, last = 0, raf = 0, made = 0;
          const tried = new Set();
          el.innerHTML = `<div class="slidelab">
            <div class="panel"><svg viewBox="0 0 800 380" role="img" aria-label="${t("m12.slide.aria")}"></svg></div>
            <div class="row"><strong>${t("m12.slide.pick")}</strong>
              ${["wide", "medium", "narrow"].map(k => `<button class="btn small ghost${k === size ? " on" : ""}" type="button" data-size="${k}">${t(`m12.slide.${k}`)}</button>`).join("")}</div>
            <div class="legend"><div>${t("m12.slide.legend.height")}</div><div>${t("m12.slide.legend.kids")}</div><div>${t("m12.slide.legend.narrow")}</div></div></div>`;
          const svg = el.querySelector("svg");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m12.slide.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          // the slide runs from the top of the tower (150, 90) down to the pool (640, 300)
          const P0 = [150, 92], P1 = [640, 296];
          const at = k => [P0[0] + (P1[0] - P0[0]) * k, P0[1] + (P1[1] - P0[1]) * k - Math.sin(k * Math.PI) * 40];
          const path = () => { const pts = []; for (let k = 0; k <= 20; k++) pts.push(at(k / 20).map(v => v.toFixed(1)).join(" ")); return "M" + pts.join(" L"); };
          svg.innerHTML = `<g font-family="Baloo 2, sans-serif" font-weight="800">
            <rect width="800" height="380" rx="16" fill="#0b2c47"/>
            <path d="M80 340 V60 M140 340 V60" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>
            ${[100, 150, 200, 250, 300].map(y => `<path d="M80 ${y} H140" stroke="#8a5a2b" stroke-width="7"/>`).join("")}
            <rect x="70" y="70" width="90" height="16" rx="5" fill="#b07a3c"/>
            <path d="M40 60 V340" stroke="#ffe46b" stroke-width="4" stroke-dasharray="8 8"/>
            <text x="30" y="210" fill="#ffe46b" font-size="18" text-anchor="middle" transform="rotate(-90 30 210)">${t("m12.slide.heightTag")}</text>
            <path class="chute" d="${path()}" fill="none" stroke="#3fa9f5" stroke-linecap="round"/>
            <path class="chute-edge" d="${path()}" fill="none" stroke="#bfe7ff" stroke-linecap="round" opacity=".5"/>
            <ellipse cx="690" cy="320" rx="100" ry="30" fill="#3fa9f5"/><ellipse cx="690" cy="316" rx="80" ry="20" fill="#7cc8ff"/>
            <g class="kids"></g>
            <rect x="470" y="22" width="300" height="64" rx="14" fill="#f3f9fd"/>
            <text class="rate" x="620" y="64" text-anchor="middle" font-size="26" fill="#1d2b3a"></text>
          </g>`;
          const kidsG = svg.querySelector(".kids");
          function paint() {
            const w = WIDTH[size];
            svg.querySelector(".chute").setAttribute("stroke-width", w);
            svg.querySelector(".chute-edge").setAttribute("stroke-width", Math.max(2, w - 14));
            svg.querySelector(".rate").textContent = t("m12.slide.rate", { n: RATE[size] });
            const r = Math.min(13, 4 + w / 3);
            kidsG.innerHTML = kids.map(k => {
              const [x, y] = at(k.p);
              return `<g transform="translate(${x.toFixed(1)} ${(y - r + 2).toFixed(1)})"><circle r="${r}" fill="${k.c}"/>
                <circle cx="-${(r / 3).toFixed(1)}" cy="-2" r="2" fill="#111"/><circle cx="${(r / 3).toFixed(1)}" cy="-2" r="2" fill="#111"/></g>`;
            }).join("");
          }
          function tick(now) {
            if (!svg.isConnected) return;
            const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
            clock += dt;
            if (clock >= 1 / RATE[size]) { clock = 0; kids.push({ p: 0, c: COLORS[made++ % COLORS.length] }); }
            kids.forEach(k => k.p += dt / 2.2);
            kids = kids.filter(k => k.p < 1);
            paint();
            raf = requestAnimationFrame(tick);
          }
          el.addEventListener("click", e => {
            const b = e.target.closest("[data-size]"); if (!b) return;
            size = b.dataset.size; Sfx.pop();
            el.querySelectorAll("[data-size]").forEach(x => x.classList.toggle("on", x === b));
            tried.add(size); paint();
            if (tried.has("wide") && tried.has("narrow") && !hint.dataset.done) {
              hint.dataset.done = "1"; hint.textContent = "★"; ctx.unlock();
              ctx.say([].concat(t(`m12.slide.${size}Say`), t("m12.slide.done")));
            } else ctx.say(`m12.slide.${size}Say`);
          });
          paint();
          return {
            enter() { ctx.say(ctx.k("intro")); cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(tick); },
            leave() { cancelAnimationFrame(raf); }
          };
        }
      }
    }
  });
})();
