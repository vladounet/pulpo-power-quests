/* Mission 16 · The Wire That Became a Magnet — Oersted's discovery and the electromagnet. Texts: i18n/<lang>/m16.js */
(function () {
  const HEAD = `font-family="Baloo 2, sans-serif" font-weight="800"`;
  const NORTH = -90;  // screen angle (degrees) of north: straight up
  const SWING = 60;   // how far the needle swings when the current flows

  /* drawing-pad stamps (140×110) */
  const clip = (x, y, r = 0) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0 v18 a6 6 0 0 0 12 0 v-15 a4.5 4.5 0 0 0 -9 0 v12" fill="none" stroke="#7a8592" stroke-width="3" stroke-linecap="round"/>`;
  Quest.Art.add({
    "m16.coil": `<rect x="14" y="44" width="112" height="22" rx="4" fill="#9aa3ad"/>
      ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${28 + i * 11}" cy="55" rx="5" ry="20" fill="none" stroke="#d9822b" stroke-width="4"/>`).join("")}
      <path d="M28 75 C20 95 10 100 4 104 M116 75 C124 95 132 100 136 104" stroke="#d9822b" stroke-width="4" fill="none"/>`,
    "m16.clips": `${clip(30, 20, -15)}${clip(62, 14)}${clip(94, 22, 18)}${clip(44, 56, 10)}${clip(80, 58, -12)}`,
    "m16.compass": `<circle cx="70" cy="55" r="44" fill="#f3f9fd" stroke="#7a8592" stroke-width="5"/><text x="70" y="27" text-anchor="middle" ${HEAD} font-size="15" fill="#1d2b3a">N</text>
      <path d="M70 30 L80 55 H60Z" fill="#e23b3b"/><path d="M70 80 L80 55 H60Z" fill="#9aa3ad"/><circle cx="70" cy="55" r="5" fill="#1d2b3a"/>`
  });

  /* the Scrap Crane at the Abyss docks; lit = its electromagnet glows and lifts the iron junk off the road */
  const crane = ({ lit } = {}) => {
    const junk = `<path d="M-30 0 q30 -26 60 0z" fill="#5b6470"/><path d="M-14 -6 v-22 m-8 6 h16 M-22 -8 q8 10 16 0" stroke="#7a8592" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${[0, 1, 2, 3].map(i => `<ellipse cx="${6 + i * 9}" cy="${-8 - (i % 2) * 4}" rx="6" ry="4" fill="none" stroke="#9aa3ad" stroke-width="3"/>`).join("")}`;
    return `<svg viewBox="0 0 400 300" role="img" class="crane${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m16.art.lit" : "m16.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#123a5c" : "#071d30"}"/>
      <path d="M0 262 Q100 246 200 256 T400 252 V300 H0Z" fill="#6f5a3a"/>
      <rect x="40" y="90" width="26" height="170" fill="#e0a12b"/><path d="M40 260 H66 M40 120 L66 150 M66 150 L40 180 M40 180 L66 210 M66 210 L40 240" stroke="#a8721a" stroke-width="4"/>
      <rect x="30" y="250" width="60" height="14" fill="#5b6470"/>
      <path d="M40 92 L250 70 L254 84 L66 106Z" fill="#e0a12b"/><path d="M250 76 V${lit ? 130 : 186}" stroke="#2d3540" stroke-width="3"/>
      <g transform="translate(250 ${lit ? 130 : 186})"><rect x="-34" y="0" width="68" height="20" rx="6" fill="#3b4758"/><rect class="disc" x="-30" y="18" width="60" height="8" rx="3"/>
        ${lit ? `<g class="field" fill="none" stroke="#7cf0ff" stroke-width="3"><path d="M-40 10 q-20 30 10 40 M40 10 q20 30 -10 40"/></g><g transform="translate(0 44)">${junk}</g>` : ""}</g>
      ${lit ? "" : `<g transform="translate(250 254)">${junk}</g><g transform="translate(320 254)">${junk}</g>
        <text x="300" y="150" text-anchor="middle" ${HEAD} font-size="20" fill="#ffd166">OFF</text>`}
      <path d="M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;
  };

  /* spring physics for a compass needle */
  function swinger(apply) {
    let a = NORTH, w = 0, target = NORTH, raf = null;
    const step = () => {
      for (let k = 0; k < 2; k++) {
        const d = ((a - target + 540) % 360) - 180;
        w += -Math.sin(d * Math.PI / 180) * 3 - w * .04;
        a += w * .05;
      }
      apply(a);
      const d = ((a - target + 540) % 360) - 180;
      if (Math.abs(w) < .2 && Math.abs(d) < .4) { raf = null; return; }
      raf = requestAnimationFrame(step);
    };
    apply(a);
    return { go(t) { target = t; if (!raf) raf = requestAnimationFrame(step); }, stop() { if (raf) cancelAnimationFrame(raf); raf = null; } };
  }

  const LOOP = [["B.p", "S.a"], ["S.b", "C.a"], ["C.b", "B.n"]];

  Quest.mission({
    id: "m16", n: 16,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .crane .disc { fill: #2d3540; }
      .crane.lit .disc { fill: #7cf0ff; filter: drop-shadow(0 0 8px #7cf0ff); }
      .crane .field { animation: m16pulse 1s ease-in-out infinite alternate; }
      @keyframes m16pulse { to { opacity: .35; } }
      .m16-wire svg { width: 100%; height: auto; display: block; background: #f3ecd9; border-radius: 14px; }
      .m16-wire .flow { stroke-dasharray: 10 18; opacity: 0; }
      .m16-wire.on .flow { opacity: 1; animation: m16flow .6s linear infinite; }
      .m16-wire.on.back .flow { animation-direction: reverse; }
      @keyframes m16flow { to { stroke-dashoffset: -28; } }
      .m16-wire .glow { opacity: 0; transition: opacity .3s; } .m16-wire.on .glow { opacity: .7; }
      .m16-wire .lever { transition: transform .3s; transform-box: view-box; transform-origin: 232px 22px; transform: rotate(-35deg); }
      .m16-wire.on .lever { transform: rotate(0deg); }
      .m16-goals { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; }
      .m16-goals span { background: rgba(255,255,255,.12); border-radius: 999px; padding: 5px 12px; font-weight: 800; }
      .m16-goals span.ok { background: var(--good); color: var(--bg-deep); }
      .m16-tools { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }`,
    art: { crane },
    badge: {
      color: "#d9822b", scene: "crane",
      art: `<rect x="70" y="80" width="100" height="26" rx="5" fill="#9aa3ad" stroke="#fff" stroke-width="3"/>
        ${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${82 + i * 13}" cy="93" rx="5" ry="20" fill="none" stroke="#d9822b" stroke-width="5"/>`).join("")}
        ${clip(86, 118, -10)}${clip(112, 120)}${clip(138, 118, 12)}`
    },
    scenes: [
      { type: "story", art: "crane" },
      { type: "widget", id: "wire", widget: "oersted", next: "btn.gotIt" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        help: ["sim.help", "sim.helpSwitch", "m16.play.helpCoil"],
        parts: [
          { id: "B", type: "battery", x: 40, y: 300 },
          { id: "S", type: "switch", x: 310, y: 60 },
          { id: "C", type: "coil", x: 560, y: 300 }
        ],
        levels: [
          { name: "m16.play.l1name", intro: "m16.play.l1intro", hint: "m16.play.hint1", win: "m16.play.l1win", check: "lift" },
          { name: "m16.play.l2name", intro: "m16.play.l2intro", hint: "m16.play.hint2", win: "m16.play.l2win", check: "strong",
            load: { wires: LOOP, switches: { S: false }, levels: { C: 10 } } }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["stronger", "💪"], ["weaker", "🪶"], ["nothing", "🚫"]], correct: "weaker" },
      { type: "draw", stamps: ["m16.coil", "m16.clips", "pic.battery", "pic.switch", "m16.compass", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      lift(s, board, api) {
        if (s.clipsHeld.C > 0) { api.win(); return; }
        if (!board.switches.S && board.solve({ switches: { S: true } }).clipsHeld.C > 0) api.say("sim.closeit");
      },
      /* 8 clips (40 turns), then open the switch to drop them. board.levels is new after every (re)load. */
      strong(s, board, api) {
        const n = s.clipsHeld.C || 0;
        if (n >= 8 && board.switches.S) { board.m16full = board.levels; api.say("m16.play.nowDrop"); return; }
        if (board.m16full === board.levels && !board.switches.S) { api.win(); return; }
        if (n > 0) api.say(board.level("C") >= 20 ? "m16.play.more20" : "m16.play.more10");
        else if (!board.switches.S && board.solve({ switches: { S: true } }).clipsHeld.C > 0) api.say("sim.closeit");
      }
    },

    widgets: {
      /* Oersted's experiment, seen from above: a wire laid over a compass, a switch, and a battery you can turn round */
      oersted: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          let on = false, flipped = false, last = "", first = null;
          const dirs = new Set();
          const seen = { on: false, off: false, flip: false };
          el.innerHTML = `<div class="m16-wire">
            <div class="m16-goals">${["on", "off", "flip"].map(g => `<span data-g="${g}">${t("m16.wire.goals." + g)}</span>`).join("")}</div>
            <svg viewBox="0 0 800 420" role="img" aria-label="${t("m16.wire.aria")}">
              <path d="M400 22 H266 M232 22 H120 V140 M120 280 V398 H300 M360 398 H400" stroke="#d9822b" stroke-width="7" fill="none" stroke-linecap="round"/>
              <g class="bat"></g>
              <circle cx="232" cy="22" r="7" fill="#2d3540"/><circle cx="266" cy="22" r="7" fill="#2d3540"/>
              <path class="lever" d="M232 22 H270" stroke="#9aa3ad" stroke-width="8" stroke-linecap="round"/>
              <circle class="glow" cx="330" cy="398" r="34" fill="#ffe46b"/><circle cx="330" cy="398" r="20" fill="#fff6c8" stroke="#d99a00" stroke-width="3"/>
              <circle cx="400" cy="210" r="140" fill="#f3f9fd" stroke="#7a8592" stroke-width="8"/>
              ${["N", "E", "S", "W"].map((l, i) => `<text x="${400 + Math.sin(i * Math.PI / 2) * 112 + (i % 2 ? 0 : 28)}" y="${218 - Math.cos(i * Math.PI / 2) * 112}" text-anchor="middle" ${HEAD} font-size="24" fill="${i ? "#5b6470" : "#e23b3b"}">${l}</text>`).join("")}
              <g class="needle"><path d="M490 210 L400 196 V224Z" fill="#e23b3b"/><path d="M310 210 L400 196 V224Z" fill="#9aa3ad"/></g>
              <circle cx="400" cy="210" r="9" fill="#1d2b3a"/>
              <path d="M400 22 V398" stroke="#d9822b" stroke-width="9" opacity=".9"/>
              <path class="flow" d="M400 30 V390" stroke="#ffe46b" stroke-width="5"/>
            </svg>
            <div class="m16-tools">
              <button class="btn small" type="button" data-act="switch">${t("m16.wire.close")}</button>
              <button class="btn small ghost" type="button" data-act="flip">${t("m16.wire.flip")}</button>
            </div></div>`;
          const box = el.querySelector(".m16-wire"), needle = el.querySelector(".needle"), swBtn = el.querySelector('[data-act="switch"]');
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m16.wire.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const say = key => { if (key === last) return; last = key; ctx.say(key); };
          // the needle is drawn pointing east (0°); turn it to the screen angle a
          const sw = swinger(a => needle.setAttribute("transform", `rotate(${a.toFixed(2)} 400 210)`));
          function drawBattery() {
            const top = flipped ? "−" : "+", bottom = flipped ? "+" : "−";
            el.querySelector(".bat").innerHTML = `<rect x="92" y="140" width="56" height="140" rx="8" fill="#2d3540"/>
              <rect x="92" y="${flipped ? 210 : 140}" width="56" height="70" rx="8" fill="#f6b90b"/>
              <text x="120" y="172" text-anchor="middle" ${HEAD} font-size="30" fill="${flipped ? "#fff" : "#e23b3b"}">${top}</text>
              <text x="120" y="266" text-anchor="middle" ${HEAD} font-size="30" fill="${flipped ? "#e23b3b" : "#fff"}">${bottom}</text>`;
            box.classList.toggle("back", flipped);
          }
          /* + at the top: current runs south along the wire, on top of the needle, so the needle's north end swings east */
          const aim = () => (on ? NORTH + (flipped ? -SWING : SWING) : NORTH);
          function update(why) {
            box.classList.toggle("on", on);
            swBtn.textContent = t(on ? "m16.wire.open" : "m16.wire.close");
            sw.go(aim());
            if (on) { if (first === null) first = flipped; dirs.add(flipped); seen.on = true; }
            else if (why === "switch" && seen.on) seen.off = true;
            seen.flip = dirs.size === 2;
            const key = on ? (flipped !== first ? "m16.wire.reversed" : "m16.wire.swing") : why === "switch" ? "m16.wire.back" : "m16.wire.flipped";
            el.querySelectorAll("[data-g]").forEach(s => s.classList.toggle("ok", seen[s.dataset.g]));
            if (seen.on && seen.off && seen.flip && !hint.dataset.done) {
              hint.dataset.done = "1"; hint.textContent = "★"; ctx.unlock(); Sfx.win(); ctx.react("jump");
              last = ""; ctx.say([].concat(t(key), t("m16.wire.done")));
            } else say(key);
          }
          el.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return;
            if (b.dataset.act === "switch") { on = !on; Sfx.snap(); update("switch"); }
            else if (b.dataset.act === "flip") { flipped = !flipped; Sfx.pop(); drawBattery(); update("flip"); }
          });
          drawBattery();
          return { enter() { ctx.say("m16.wire.intro"); }, leave() { sw.stop(); } };
        }
      }
    }
  });
})();
