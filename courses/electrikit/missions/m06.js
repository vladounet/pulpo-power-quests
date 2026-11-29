/* Mission 6 · The Staircase Riddle — two-way switches. Texts: i18n/<lang>/m06.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  let n = 0;

  /* the Shell Tower: a spiral staircase with one lamp, a switch at the bottom and one at the top */
  const tower = ({ lit } = {}) => {
    const id = "tw" + (++n);
    const steps = Array.from({ length: 7 }, (_, i) => {
      const y = 230 - i * 26, x = i % 2 ? 210 : 150;
      return `<rect x="${x}" y="${y}" width="56" height="10" rx="3" fill="#e9d2b0"/>`;
    }).join("");
    return `<svg viewBox="0 0 400 300" role="img" class="tower${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m06.art.lit" : "m06.art.dark")}">
      <defs><radialGradient id="${id}g"><stop offset="0" stop-color="#fff3a0" stop-opacity=".95"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 262 Q90 240 200 252 T400 248 V300 H0Z" fill="#c9a86a"/>
      <path d="M120 262 Q110 120 160 52 Q200 10 240 52 Q290 120 280 262Z" fill="#f2c6a0" stroke="#d99a6c" stroke-width="4"/>
      <path d="M150 80 Q200 64 250 82 M136 130 Q200 110 264 132 M128 185 Q200 165 272 186" fill="none" stroke="#d99a6c" stroke-width="4" opacity=".7"/>
      <circle class="halo" cx="200" cy="120" r="110" fill="url(#${id}g)"/>
      ${steps}
      <line x1="200" y1="58" x2="200" y2="96" stroke="#9aa3ad" stroke-width="3"/><circle class="lamp" cx="200" cy="104" r="12"/>
      <rect x="140" y="226" width="12" height="16" rx="3" fill="#8fdc6a"/><rect x="252" y="66" width="12" height="16" rx="3" fill="#8fdc6a"/>
      <g transform="translate(${lit ? 232 : 96} ${lit ? 44 : 226})"><g class="turtle">
        <ellipse cx="0" cy="0" rx="20" ry="12" fill="#4c9a5a"/><path d="M-14 -4 q14 -12 28 0" fill="none" stroke="#2f6b3a" stroke-width="3"/>
        <circle cx="22" cy="-2" r="7" fill="#7cc47f"/><circle cx="24" cy="-4" r="1.6" fill="#111"/>
      </g></g>
      ${lit ? "" : `<text x="70" y="208" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#ffd166">?!</text>`}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;
  };

  /* one lamp from two switches: in every state, flipping either switch must change the lamp */
  function stairs(s, board, api) {
    const lit = (x, y) => board.solve({ switches: { T1: x, T2: y } }).bulbs.L > LIT();
    const L = [[lit(false, false), lit(false, true)], [lit(true, false), lit(true, true)]];
    const flat = [].concat(...L);
    if (!flat.some(Boolean)) {
      if (s.find("L.a") === s.find("L.b") && board.wires.length > 1) api.say("sim.bypass");
      return;
    }
    if (flat.every(Boolean)) { api.say("m06.play.always"); return; }
    const byBottom = L[0][0] === L[0][1] && L[1][0] === L[1][1]; // only switch 1 matters
    const byTop = L[0][0] === L[1][0] && L[0][1] === L[1][1];    // only switch 2 matters
    if (L[0][0] === L[1][1] && L[0][1] === L[1][0] && L[0][0] !== L[0][1]) api.win();
    else if (byBottom) api.say("m06.play.onlyBottom");
    else if (byTop) api.say("m06.play.onlyTop");
  }

  Quest.mission({
    id: "m06", n: 6,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .tower .lamp { fill: #3b4758; transition: fill .8s; }
      .tower .halo { opacity: 0; transition: opacity .8s; }
      .tower.lit .lamp { fill: #ffe46b; filter: drop-shadow(0 0 12px #ffe46b); }
      .tower.lit .halo { opacity: 1; }
      .tower:not(.lit) .turtle { animation: wobble 1.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes wobble { 50% { transform: rotate(-10deg); } }`,
    art: { tower },
    badge: {
      color: "#d9822b", scene: "tower",
      art: `<path d="M74 168 H98 V146 H122 V124 H146 V102 H170 V80" fill="none" stroke="#e9d2b0" stroke-width="8" stroke-linejoin="round"/>
        <circle cx="120" cy="70" r="16" fill="#ffe46b"/><path d="M120 46 V54 M100 54 l5 5 M140 54 l-5 5" stroke="#ffe46b" stroke-width="4" stroke-linecap="round"/>
        <rect x="70" y="138" width="14" height="16" rx="3" fill="#8fdc6a"/><rect x="164" y="64" width="14" height="16" rx="3" fill="#8fdc6a"/>`
    },
    scenes: [
      { type: "story", art: "tower" },
      { type: "widget", id: "junction", widget: "junction", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        width: 800, height: 480, help: ["sim.help", "sim.helpSwitch"],
        parts: [
          { id: "B", type: "battery", x: 40, y: 360 },
          { id: "T1", type: "switch2", x: 40, y: 110, labelKey: "m06.play.bottom" },
          { id: "T2", type: "switch2", x: 540, y: 110, flip: true, labelKey: "m06.play.top" },
          { id: "L", type: "bulb", x: 500, y: 360 }
        ],
        levels: [
          { name: "m06.play.l1name", intro: "m06.play.l1intro", hint: "m06.play.hint1", win: "m06.play.l1win", check: "stairs",
            load: { wires: [["B.p", "T1.c", true], ["T2.c", "L.b", true], ["L.a", "B.n", true]], switches: { T1: true, T2: false } } },
          { name: "m06.play.l2name", intro: "m06.play.l2intro", hint: "m06.play.hint2", win: "m06.play.l2win", check: "stairs" }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["yes", "✅"], ["no", "✌️"], ["magic", "🪄"]], correct: "yes" },
      { type: "draw", stamps: ["pic.stairs", "pic.bulb", "sym.switch2", "sym.lamp", "sym.battery"] },
      { type: "badge" }
    ],
    hooks: { stairs },

    widgets: {
      /* a two-way switch on its own, sending the electricity to lamp A or lamp B */
      junction: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="sim"><svg></svg></div><p class="sim-help">${ctx.t("sim.helpSwitch")}</p>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = ctx.t("m06.junction.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const seen = new Set();
          const board = new CircuitBoard(el.querySelector("svg"), {
            editable: false, width: 800, height: 520,
            parts: [
              { id: "B", type: "battery", x: 30, y: 380 },
              { id: "T", type: "switch2", x: 300, y: 230 },
              { id: "La", type: "bulb", x: 590, y: 140, label: ctx.t("m06.junction.labelA") },
              { id: "Lb", type: "bulb", x: 590, y: 380, label: ctx.t("m06.junction.labelB") }
            ],
            onChange(s, why) {
              if (why !== "switch") return;
              const way = board.switches.T ? "up" : "down";
              ctx.say(`m06.junction.${way}`);
              seen.add(way);
              if (seen.size === 2 && !hint.dataset.done) {
                hint.dataset.done = "1"; hint.textContent = "★"; ctx.unlock();
                setTimeout(() => ctx.say("m06.junction.done"), 2600);
              }
            }
          });
          board.load({
            wires: [["B.p", "T.c", true], ["T.a", "La.a", true], ["T.b", "Lb.a", true], ["La.b", "B.n", true], ["Lb.b", "B.n", true]],
            switches: { T: true }
          });
        }
      }
    }
  });
})();
