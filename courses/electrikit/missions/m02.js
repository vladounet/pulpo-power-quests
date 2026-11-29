/* Mission 2 · First Light — circuits need a closed loop; the switch opens and closes it. Texts: i18n/<lang>/m02.js */
(function () {
  const { t } = Quest;
  const lit = s => s.bulbs.L > CircuitBoard.LIT;

  let artId = 0;
  const lighthouse = ({ lit } = {}) => {
    const id = "lh" + (++artId); // unique gradient ids: a duplicate inside a hidden scene renders as nothing
    return `<svg viewBox="0 0 400 300" class="${lit ? "lit" : ""}" role="img" aria-label="${t(lit ? "m02.art.lit" : "m02.art.dark")}">
      <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lit ? "#16608a" : "#0b2c47"}"/><stop offset="1" stop-color="#061a2c"/></linearGradient>
      <radialGradient id="${id}b"><stop offset="0" stop-color="#fff3a0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="300" rx="18" fill="url(#${id}s)"/>
      <g class="beam"><path d="M150 92 L400 30 L400 160 Z" fill="url(#${id}b)"/><path d="M150 92 L-40 40 L-40 150 Z" fill="url(#${id}b)" opacity=".6"/></g>
      <path d="M0 260 Q60 220 120 245 T260 240 T400 250 V300 H0Z" fill="#c9a86a"/>
      <path d="M90 262 Q110 200 150 210 Q200 200 215 262Z" fill="#5b6470"/>
      <path d="M130 215 L138 110 H162 L170 215Z" fill="#f2f2f2"/>
      <path d="M133 180 H167 L165 160 H135Z M136 140 H164 L163 122 H137Z" fill="#e3463b"/>
      <rect x="134" y="98" width="32" height="12" fill="#2d3540"/>
      <rect class="lamp" x="139" y="80" width="22" height="18" rx="4"/>
      <path d="M134 80 L150 66 L166 80Z" fill="#e3463b"/>
      <path d="M40 300 Q30 250 45 210 Q55 250 50 300Z M320 300 Q330 240 312 200 Q300 250 310 300Z M345 300 Q355 260 340 230 Q335 265 335 300Z" fill="#2f8f5b"/>
      ${lit ? `<g class="fishy"><path d="M20 140 q14 -10 28 0 q-14 10 -28 0z M48 140 l10 -7 v14z" fill="#ff9a59"/></g>`
            : `<g class="bonk"><path d="M60 225 q14 -10 28 0 q-14 10 -28 0z M60 225 l-10 -7 v14z" fill="#8aa0b4"/><circle cx="82" cy="223" r="2" fill="#111"/></g>
               <text x="96" y="205" font-family="Baloo 2, sans-serif" font-weight="800" font-size="16" fill="#ffd166">${t("m02.art.bonk")}</text>`}
    </svg>`;
  };

  /* the real kit, wired up: shown next to the build checklist */
  const kit = () => `<h3 style="margin-top:0">${t("m02.build.picture")}</h3>
    <svg viewBox="0 0 300 220" font-family="Baloo 2, sans-serif" font-weight="800">
      <path d="M95 175 C95 210 60 120 60 60" fill="none" stroke="#e23b3b" stroke-width="6" stroke-linecap="round"/>
      <path d="M150 60 C170 20 230 40 230 95" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/>
      <path d="M270 140 C290 220 60 230 35 175" fill="none" stroke="#f6b90b" stroke-width="6" stroke-linecap="round"/>
      <rect x="20" y="160" width="100" height="40" rx="8" fill="#8fdc6a"/><circle cx="35" cy="175" r="8" fill="#23262b"/><circle cx="95" cy="175" r="8" fill="#e23b3b"/><text x="70" y="195" font-size="11" text-anchor="middle" fill="#2f6b1c">${t("part.battery")}</text>
      <rect x="40" y="45" width="130" height="36" rx="8" fill="#8fdc6a"/><circle cx="60" cy="60" r="8" fill="#e23b3b"/><circle cx="150" cy="60" r="8" fill="#23262b"/><text x="105" y="76" font-size="11" text-anchor="middle" fill="#2f6b1c">${t("part.switch")}</text>
      <rect x="200" y="125" width="90" height="36" rx="8" fill="#8fdc6a"/><circle cx="230" cy="140" r="8" fill="#e23b3b"/><circle cx="270" cy="140" r="8" fill="#23262b"/>
      <circle cx="250" cy="110" r="16" fill="#ffe46b" stroke="#d99a00" stroke-width="2"/><text x="250" y="157" font-size="11" text-anchor="middle" fill="#2f6b1c">${t("part.bulb")}</text>
      <text x="150" y="20" font-size="14" fill="#5b6b7c" text-anchor="middle">${t("m02.build.path")}</text>
    </svg>`;

  /* the bulb Pulpo unscrews in the mystery */
  const wobble = () => `<svg class="wobble-bulb" viewBox="0 0 160 170">
      <defs><radialGradient id="m02wh"><stop offset="0" stop-color="#ffe46b" stop-opacity=".9"/><stop offset="1" stop-color="#ffe46b" stop-opacity="0"/></radialGradient></defs>
      <circle class="halo" cx="80" cy="60" r="70" fill="url(#m02wh)"/>
      <g class="screw2"><circle class="glass2" cx="80" cy="60" r="38" fill="#fff3a0" stroke="#d99a00" stroke-width="3"/>
        <path d="M66 78 q7 -26 14 -8 q7 -26 14 8" fill="none" stroke="#7a6a50" stroke-width="3"/>
        <rect x="64" y="96" width="32" height="22" rx="3" fill="#c3cbd3"/></g>
      <rect x="50" y="118" width="60" height="40" rx="8" fill="#8fdc6a"/>
    </svg>`;

  /* not lit yet: is the switch open, or is the bulb bypassed? */
  function stuck(s, board, api) {
    if (!board.switches.S && lit(board.solve({ switches: { S: true } }))) { api.say("m02.play.closeit"); return true; }
    if (s.find("L.a") === s.find("L.b") && board.wires.length) { api.say("m02.play.bypass"); return true; }
    return false;
  }

  Quest.mission({
    id: "m02", n: 2,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .beam { opacity: 0; transition: opacity 1s; }
      .lit .beam { opacity: 1; animation: sweep 4s ease-in-out infinite; transform-origin: 150px 92px; }
      @keyframes sweep { 50% { transform: rotate(10deg); } }
      .lamp { fill: #3b4758; transition: fill .6s; }
      .lit .lamp { fill: #ffe46b; filter: drop-shadow(0 0 12px #ffe46b); }
      .fishy { animation: swim 9s linear infinite; }
      @keyframes swim { from { transform: translateX(-80px); } to { transform: translateX(420px); } }
      .bonk { animation: bonk 1.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes bonk { 0%, 100% { transform: translateX(0); } 45% { transform: translateX(14px); } 55% { transform: translateX(10px) rotate(-12deg); } }

      .loop-wrap { max-width: 640px; margin: 0 auto; }
      .loop-wrap svg { width: 100%; height: auto; display: block; }
      .gap-piece { cursor: pointer; transition: transform .45s cubic-bezier(.3,1.5,.5,1); transform-box: view-box; transform-origin: 100px 135px; }
      .gap-piece.open { transform: rotate(-55deg); }
      .bulb-glass, .glow-halo { transition: fill .4s, opacity .4s; }
      .tap-ring { animation: tapPulse 1.3s ease-out infinite; transform-box: fill-box; transform-origin: center; pointer-events: none; }
      @keyframes tapPulse { from { transform: scale(.6); opacity: 1; } to { transform: scale(1.6); opacity: 0; } }

      .wobble-bulb { width: 180px; margin: 0 auto; display: block; }
      .wobble-bulb.go .screw2 { animation: unscrew 1.6s ease-in-out forwards; transform-box: fill-box; transform-origin: center bottom; }
      @keyframes unscrew { 30% { transform: rotate(-8deg) translateY(-2px); } 60% { transform: rotate(8deg) translateY(-5px); } 100% { transform: rotate(-4deg) translateY(-8px); } }
      .wobble-bulb .glass2 { transition: fill .3s 1.2s; }
      .wobble-bulb.go .glass2 { fill: #dfe7ee; }
      .wobble-bulb .halo { transition: opacity .3s 1.2s; }
      .wobble-bulb.go .halo { opacity: 0; }`,
    art: { lighthouse, kit, wobble },
    badge: {
      scene: "lighthouse",
      art: `<path d="M110 160 L114 92 H126 L130 160Z" fill="#fff"/><path d="M112 140 H128 L127.5 128 H112.5Z M113 112 H127 L126.5 102 H113.5Z" fill="#e3463b"/>
        <rect x="112" y="78" width="16" height="12" rx="3" fill="#ffe46b"/><path d="M128 84 L176 66 V102Z M112 84 L64 66 V102Z" fill="#ffe46b" opacity=".6"/>
        <path d="M70 162 Q120 150 170 162 V172 H70Z" fill="#c9a86a"/>`
    },
    scenes: [
      { type: "story", art: "lighthouse" },
      { type: "widget", id: "loop", widget: "loop", next: "btn.gotIt" },
      { type: "cards", id: "parts", next: "btn.letsBuild", items: [
        { id: "battery", art: "pic.battery" }, { id: "wire", art: "pic.wire" },
        { id: "bulb", art: "pic.bulb" }, { id: "switch", art: "pic.switch" }
      ] },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        parts: [
          { id: "B", type: "battery", x: 40, y: 262 },
          { id: "S", type: "switch", x: 310, y: 54 },
          { id: "L", type: "bulb", x: 560, y: 262 }
        ],
        help: ["sim.help", "sim.helpSwitch"],
        levels: [
          { name: "m02.play.l1name", intro: "m02.play.l1intro", hint: "m02.play.hint1", win: "m02.play.l1win", check: "fix",
            load: { wires: [["B.p", "S.a"], ["S.b", "L.a"]], switches: { S: true } } },
          { name: "m02.play.l2name", intro: "m02.play.l2intro", hint: "m02.play.hint2", win: "m02.play.l2win", check: "build",
            load: { wires: [], switches: { S: false } } }
        ]
      } },
      { type: "build", art: "kit" },
      { type: "mystery", opts: [["bright", "🌟"], ["off", "🌑"], ["blue", "🔵"]], correct: "off", art: "wobble", onReveal: "wobble", delay: 1400 },
      { type: "draw", stamps: ["pic.battery", "pic.bulb", "pic.switch", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      /* level 1: one wire is missing */
      fix(s, board, api) { if (lit(s)) api.win(); else stuck(s, board, api); },
      /* level 2: the light must glow, and the switch must be able to turn it off */
      build(s, board, api) {
        if (lit(s)) {
          if (lit(board.solve({ switches: { S: false } }))) api.say("m02.play.noswitch"); else api.win();
          return;
        }
        if (stuck(s, board, api) || !board.wires.length) return;
        const n = board.wires.length;
        if (n < 3) api.say("m02.play.wire", { n }); else api.say("m02.play.lost");
      },
      /* mystery reveal: Pulpo unscrews the bulb */
      wobble(ctx) {
        const w = ctx.el.querySelector(".wobble-bulb");
        w.classList.remove("go"); void w.getBoundingClientRect(); w.classList.add("go");
      }
    },

    widgets: {
      /* a wire loop with a broken piece: tap it to close the loop and watch the electrons move */
      loop: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="loop-wrap panel"><svg viewBox="0 0 600 300" role="img">
            <defs><radialGradient id="m02halo"><stop offset="0" stop-color="#ffe46b" stop-opacity=".9"/><stop offset="1" stop-color="#ffe46b" stop-opacity="0"/></radialGradient></defs>
            <path class="loop-path" d="M140 250 H460 Q500 250 500 210 V90 Q500 50 460 50 H140 Q100 50 100 90 V210 Q100 250 140 250 Z" fill="none" stroke="#8a5a2b" stroke-width="14" stroke-linejoin="round"/>
            <path d="M140 250 H460 Q500 250 500 210 V90 Q500 50 460 50 H140 Q100 50 100 90 V210 Q100 250 140 250 Z" fill="none" stroke="#d98b3a" stroke-width="8"/>
            <rect x="88" y="112" width="24" height="46" fill="#fff"/>
            <g class="gap-piece open" role="button" tabindex="0" aria-label="${t("m02.loop.gapAria")}">
              <line x1="100" y1="112" x2="100" y2="158" stroke="#d98b3a" stroke-width="12" stroke-linecap="round"/>
              <circle cx="100" cy="112" r="7" fill="#9aa3ad"/><circle cx="100" cy="158" r="7" fill="#9aa3ad"/>
              <circle cx="100" cy="135" r="34" fill="transparent"/>
            </g>
            <circle class="tap-ring" cx="100" cy="135" r="30" fill="none" stroke="#ffe46b" stroke-width="4"/>
            <g class="electrons"></g>
            <circle class="glow-halo" cx="300" cy="50" r="90" fill="url(#m02halo)" opacity="0"/>
            <path d="M286 62 h28 v16 h-28z" fill="#9aa3ad"/>
            <circle class="bulb-glass" cx="300" cy="36" r="26" fill="#e6edf3" stroke="#9aa3ad" stroke-width="3"/>
            <path d="M290 50 q5 -18 10 -6 q5 -18 10 6" fill="none" stroke="#7a6a50" stroke-width="2"/>
            <g transform="translate(240 232)">
              <rect width="120" height="38" rx="8" fill="#2d3540"/><rect width="56" height="38" rx="8" fill="#f6b90b"/>
              <rect x="120" y="12" width="8" height="14" rx="2" fill="#9aa3ad"/>
              <text x="100" y="26" fill="#fff" font-family="Baloo 2, sans-serif" font-weight="800" font-size="20">+</text>
              <text x="16" y="27" fill="#2d3540" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">−</text>
            </g>
            <text x="300" y="296" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="#5b6b7c">${t("m02.loop.battery")}</text>
            <text class="gap-label" x="44" y="140" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="#c0392b">${t("m02.loop.gap")}</text>
          </svg></div>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m02.loop.hint");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const $ = s => el.querySelector(s);
          const path = $(".loop-path"), total = path.getTotalLength(), N = 18;
          const dots = Array.from({ length: N }, () => {
            const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            c.setAttribute("r", "6"); c.setAttribute("fill", "#3fa9f5"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", "2");
            $(".electrons").appendChild(c); return c;
          });
          let closed = false, learned = false, offset = 0, raf = null;
          const draw = () => dots.forEach((c, i) => {
            const p = path.getPointAtLength(((i / N) * total + offset) % total);
            c.setAttribute("cx", p.x); c.setAttribute("cy", p.y);
            c.style.opacity = !closed && p.x < 110 && p.y > 104 && p.y < 166 ? 0 : 1; // nothing sits in the gap
          });
          const tick = () => { if (closed) offset = (offset + 1.6) % total; draw(); raf = requestAnimationFrame(tick); };
          draw();
          const piece = $(".gap-piece");
          function toggle() {
            closed = !closed;
            piece.classList.toggle("open", !closed);
            $(".tap-ring").style.display = "none";
            $(".gap-label").style.opacity = closed ? 0 : 1;
            $(".glow-halo").setAttribute("opacity", closed ? 1 : 0);
            $(".bulb-glass").setAttribute("fill", closed ? "#ffe46b" : "#e6edf3");
            if (closed) {
              Quest.Sfx.ding();
              if (!learned) { learned = true; ctx.say("m02.loop.learned"); } else ctx.say("m02.loop.again");
            } else {
              Quest.Sfx.snap();
              if (learned) { ctx.say("m02.loop.stopped"); ctx.unlock(); hint.textContent = t("m02.loop.found"); }
            }
          }
          piece.addEventListener("click", toggle);
          piece.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
          return {
            enter() { if (!raf) tick(); ctx.say("m02.loop.intro"); },
            leave() { cancelAnimationFrame(raf); raf = null; }
          };
        }
      }
    }
  });
})();
