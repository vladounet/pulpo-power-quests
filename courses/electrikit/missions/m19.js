/* Mission 19 · Crank It Back! — the generator: motion makes electricity. Texts: i18n/<lang>/m19.js */
(function () {
  const LIT = () => CircuitBoard.LIT;

  /* drawing-pad stamps (140×110) for the energy-chain comic */
  Quest.Art.add({
    "m19.hand": `<path d="M40 100 V54 q0 -10 9 -10 q9 0 9 10 V40 q0 -10 9 -10 q9 0 9 10 V44 q0 -10 9 -10 q9 0 9 10 V56 q0 -10 9 -10 q9 0 9 10 V82 q0 22 -24 22 H58 q-18 0 -18 -4Z" fill="#f2c6a0" stroke="#b97a52" stroke-width="3" stroke-linejoin="round"/>`,
    "m19.crank": `<rect x="20" y="50" width="70" height="44" rx="10" fill="#d9822b" stroke="#a35a18" stroke-width="3"/><circle cx="55" cy="40" r="26" fill="#c3cbd3" stroke="#6d7781" stroke-width="4"/>
      <path d="M55 40 L102 20" stroke="#6d7781" stroke-width="7" stroke-linecap="round"/><rect x="98" y="6" width="14" height="22" rx="5" fill="#e23b3b"/>`,
    "m19.turbine": `<path d="M70 104 L66 50 H74 Z" fill="#dfe7ee" stroke="#9aa3ad" stroke-width="2"/><g transform="translate(70 46)"><path d="M0 0 L-4 -40 L4 -40Z M0 0 L36 20 L32 26Z M0 0 L-36 20 L-32 26Z" fill="#eef4f8" stroke="#9aa3ad" stroke-width="2"/><circle r="5" fill="#6d7781"/></g>`,
    "m19.food": `<ellipse cx="70" cy="80" rx="56" ry="16" fill="#eef4f8" stroke="#9aa3ad" stroke-width="3"/><ellipse cx="56" cy="70" rx="18" ry="12" fill="#f6d36b" stroke="#c99a2e" stroke-width="2"/>
      <circle cx="88" cy="66" r="12" fill="#e23b3b"/><path d="M88 54 q4 -8 10 -8" stroke="#3f9d5a" stroke-width="3" fill="none"/>`,
    "m19.sun": `<circle cx="70" cy="55" r="24" fill="#ffd23a"/><path d="M70 10 v14 M70 86 v14 M25 55 h14 M101 55 h14 M38 23 l10 10 M92 77 l10 10 M102 23 l-10 10 M48 77 l-10 10" stroke="#ffd23a" stroke-width="6" stroke-linecap="round"/>`
  });

  /* Voltopia Power Station: a water wheel in the sea current; lit = wheel turning, windows bright */
  const station = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="station${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m19.art.lit" : "m19.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 256 Q100 238 200 250 T400 246 V300 H0Z" fill="#c9a86a"/>
      <rect x="190" y="110" width="170" height="144" rx="6" fill="#5b6470"/><path d="M182 114 H368 L350 90 H200Z" fill="#7a8592"/>
      ${[0, 1, 2].map(i => `<rect class="win" x="${208 + i * 50}" y="130" width="34" height="34" rx="4"/>`).join("")}
      <rect x="258" y="200" width="34" height="54" rx="4" fill="#2d3540"/>
      <path d="M0 150 C40 140 60 160 100 150 M0 190 C40 180 60 200 100 190" stroke="#7cc8ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7" class="current"/>
      <path d="M100 170 H190" stroke="#3b4758" stroke-width="10"/>
      <g transform="translate(100 170)"><g class="wheel"><circle r="56" fill="none" stroke="#a35a18" stroke-width="8"/>
        ${[0, 45, 90, 135].map(a => `<path d="M0 0 L0 -56 M0 0 L0 56" transform="rotate(${a})" stroke="#a35a18" stroke-width="6"/>`).join("")}
        ${[0, 60, 120, 180, 240, 300].map(a => `<rect x="-10" y="-70" width="20" height="18" rx="3" fill="#d9822b" transform="rotate(${a})"/>`).join("")}<circle r="10" fill="#6d7781"/></g></g>
      ${lit ? "" : `<path d="M64 128 q22 30 0 64 M86 116 q-16 44 10 94 M128 124 q16 32 -6 72" stroke="#2f8f5b" stroke-width="7" fill="none" stroke-linecap="round"/>`}
      ${lit ? `<path d="M380 60 l-12 22 h10 l-8 20 l20 -26 h-10 l8 -16z" fill="#ffe46b"/>`
             : `<text x="275" y="80" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#ffd166">0 %</text>`}
      <path d="M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;

  /* the crank updates many times a second, so each tip is said only once per level */
  function generate(v, goal, board, api, test, out) {
    if (v > goal) { api.win(); return; }
    const said = board._said || (board._said = {});
    const tip = v > LIT() ? "m19.play.faster" : board.level("G") === 0 && out(board.solve(test)) > LIT() ? "m19.play.turnIt" : null;
    if (tip && !said[tip]) { said[tip] = true; api.say(tip); }
  }

  Quest.mission({
    id: "m19", n: 19,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .station .win { fill: #2d3540; transition: fill .8s; }
      .station.lit .win { fill: #ffe46b; filter: drop-shadow(0 0 8px #ffe46b); }
      .station.lit .wheel { animation: spin 4s linear infinite; }
      .station .current { animation: drift 3s ease-in-out infinite alternate; }
      @keyframes drift { to { transform: translateX(14px); } }
      .indlab svg { width: 100%; max-width: 620px; height: auto; display: block; margin: 0 auto; }
      .indlab .bar { transition: transform .9s ease-in-out; }
      .indlab.in .bar { transform: translateX(196px); }
      .indlab .needle { transition: transform .35s cubic-bezier(.3,1.6,.5,1); transform-box: view-box; transform-origin: 400px 284px; }
      .indlab .wire { stroke: #6d7781; transition: stroke .2s; }
      .indlab.flow .wire { stroke: #ffd23a; }
      .indlab .tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 10px; }
      .indlab .goalbar { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; }
      .indlab .goalbar span { background: rgba(255,255,255,.12); border-radius: 999px; padding: 5px 12px; font-weight: 800; }
      .indlab .goalbar span.ok { background: var(--good); color: var(--bg-deep); }`,
    art: { station },
    badge: {
      color: "#d9822b", scene: "station",
      art: `<circle cx="120" cy="104" r="44" fill="none" stroke="#fff" stroke-width="6"/><path d="M120 104 L170 82" stroke="#fff" stroke-width="8" stroke-linecap="round"/><rect x="164" y="64" width="16" height="26" rx="6" fill="#e23b3b" stroke="#fff" stroke-width="2"/>
        <path d="M124 80 l-14 26 h12 l-10 24 l24 -32 h-12 l10 -18z" fill="#ffe46b" stroke="#fff" stroke-width="2"/>`
    },
    scenes: [
      { type: "story", art: "station" },
      { type: "cards", key: "m19.twins", items: [{ id: "motor" }, { id: "generator" }, { id: "secret" }], next: "btn.gotIt" },
      { type: "widget", id: "coil", widget: "indlab", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", next: "btn.realKit", config: {
        help: ["sim.help", "m19.play.helpCrank"],
        levels: [
          { name: "m19.play.l1name", intro: "m19.play.l1intro", hint: "m19.play.hint1", win: "m19.play.l1win", check: "light",
            parts: [
              { id: "G", type: "crank", x: 40, y: 300 },
              { id: "L", type: "bulb", x: 560, y: 300 }
            ] },
          { name: "m19.play.l2name", intro: "m19.play.l2intro", hint: "m19.play.hint2", win: "m19.play.l2win", check: "chain",
            parts: [
              { id: "G", type: "crank", x: 40, y: 300 },
              { id: "M", type: "motor", x: 560, y: 300 }
            ] }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["easier", "🪶"], ["same", "🟰"], ["harder", "🏋️"]], correct: "harder" },
      { type: "draw", stamps: ["m19.sun", "m19.food", "m19.hand", "m19.crank", "pic.bulb", "pic.arrow", "m19.turbine"] },
      { type: "badge" }
    ],

    hooks: {
      light(s, board, api) { generate(s.bulbs.L, .16, board, api, { levels: { G: 1 } }, r => r.bulbs.L); },
      chain(s, board, api) { generate(Math.abs(s.motors.M), .4, board, api, { levels: { G: 1 } }, r => Math.abs(r.motors.M)); }
    },

    widgets: {
      /* a magnet, a coil and a meter: electricity only while the magnet moves */
      indlab: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          el.innerHTML = `<div class="indlab">
            <div class="goalbar">${["in", "still", "out"].map(g => `<span data-g="${g}">${t("m19.coil.goals." + g)}</span>`).join("")}</div>
            <div class="panel"><svg viewBox="0 0 520 330" role="img" aria-label="${t("m19.coil.aria")}"><g font-family="Baloo 2, sans-serif" font-weight="800">
              <path class="wire" d="M250 150 V230 H340 M390 150 V200 H460 V230" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="236" y="106" width="168" height="48" rx="8" fill="none" stroke="#9aa3ad" stroke-width="3" stroke-dasharray="6 6"/>
              <g class="bar"><rect x="30" y="112" width="74" height="36" rx="4" fill="#e23b3b"/><rect x="104" y="112" width="74" height="36" rx="4" fill="#3f7fd9"/>
                <text x="67" y="138" text-anchor="middle" font-size="22" fill="#fff">N</text><text x="141" y="138" text-anchor="middle" font-size="22" fill="#fff">S</text></g>
              ${[250, 266, 282, 298, 314, 330, 346, 362, 378, 394].map(x => `<ellipse cx="${x}" cy="130" rx="7" ry="34" fill="none" stroke="#d9822b" stroke-width="5"/>`).join("")}
              <text x="320" y="86" text-anchor="middle" font-size="15" fill="#1d2b3a">${t("m19.coil.coil")}</text>
              <rect x="320" y="226" width="160" height="96" rx="12" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="4"/>
              <path d="M340 284 A60 60 0 0 1 460 284" fill="none" stroke="#1d2b3a" stroke-width="3"/><path d="M400 222 V232" stroke="#1d2b3a" stroke-width="3"/>
              <g class="needle"><path d="M400 284 V238" stroke="#e23b3b" stroke-width="5" stroke-linecap="round"/></g><circle cx="400" cy="284" r="7" fill="#1d2b3a"/>
              <text x="400" y="312" text-anchor="middle" font-size="14" fill="#1d2b3a">${t("m19.coil.meter")}</text>
            </g></svg></div>
            <div class="tools">
              <button class="btn small" type="button" data-act="move">${t("m19.coil.push")}</button>
              <button class="btn small ghost" type="button" data-act="still">${t("m19.coil.hold")}</button></div></div>`;
          const lab = el.querySelector(".indlab"), needle = el.querySelector(".needle"), moveBtn = el.querySelector('[data-act="move"]');
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m19.coil.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          let inside = false, busy = false, solved = false;
          const seen = new Set();
          function kick(dir) {
            lab.classList.add("flow"); needle.style.transform = `rotate(${dir * 40}deg)`;
            Sfx.tone(dir > 0 ? 520 : 390, .2, "triangle", .06);
            setTimeout(() => { needle.style.transform = ""; lab.classList.remove("flow"); }, 900);
          }
          function mark(g, key) {
            const first = !seen.has(g);
            seen.add(g); el.querySelector(`[data-g="${g}"]`).classList.add("ok");
            if (seen.size === 3 && !solved) {
              solved = true; hint.textContent = "★"; ctx.unlock(); ctx.react("jump");
              ctx.say([key, "m19.coil.done"].flatMap(k => [].concat(t(k))));
            } else ctx.say(first || g !== "still" ? key : "m19.coil.stillAgain");
          }
          moveBtn.onclick = () => {
            if (busy) return; busy = true;
            inside = !inside; lab.classList.toggle("in", inside);
            kick(inside ? 1 : -1);
            moveBtn.textContent = t(inside ? "m19.coil.pull" : "m19.coil.push");
            mark(inside ? "in" : "out", inside ? "m19.coil.in" : "m19.coil.out");
            setTimeout(() => { busy = false; }, 950);
          };
          el.querySelector('[data-act="still"]').onclick = () => {
            if (busy) return;
            Sfx.click();
            if (!inside) { ctx.say("m19.coil.stillOutside"); return; }
            mark("still", "m19.coil.still");
          };
        }
      }
    }
  });
})();
