/* Boss 2 · Voltopia Traffic Light — everything from Zone 2 in one circuit. Texts: i18n/<lang>/b2.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const GOALS = [
    { key: "b2.brief.goals.0", check: "red" },
    { key: "b2.brief.goals.1", check: "green" },
    { key: "b2.brief.goals.2", check: "notBoth" },
    { key: "b2.brief.goals.3", check: "night" },
    { key: "b2.brief.goals.4", check: "noShort" }
  ];
  /* lamps with the main switch S and the lever T set as asked (T true = up) */
  const lamps = (board, S, T) => {
    const s = board.solve({ switches: { S, T } });
    return { red: s.bulbs.R > LIT(), green: s.bulbs.G > LIT(), short: s.short };
  };

  let artId = 0;
  const crossing = ({ lit } = {}) => {
    const id = "b2x" + (++artId);
    const fish = (x, y, c, flip, cls) => `<g class="${cls}" transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">
      <path d="M-16 0 q16 -12 32 0 q-16 12 -32 0z M16 0 l10 -8 v16z" fill="${c}"/><circle cx="-8" cy="-2" r="2" fill="#111"/></g>`;
    return `<svg viewBox="0 0 400 300" role="img" class="xing${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "b2.art.lit" : "b2.art.dark")}">
      <defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 150 H400 M200 40 V300" stroke="#2c6f8f" stroke-width="56" opacity=".55"/>
      <path d="M0 150 H400 M200 40 V300" stroke="#e8f6ff" stroke-width="3" stroke-dasharray="14 12" opacity=".5"/>
      <rect x="276" y="40" width="10" height="120" fill="#5b6470"/>
      <rect x="262" y="22" width="38" height="70" rx="10" fill="#2d3540"/>
      <circle class="red" cx="281" cy="42" r="12"/><circle class="green" cx="281" cy="72" r="12"/>
      ${lit ? fish(120, 150, "#ff9a59", false, "go") + fish(300, 220, "#7cc8ff", true, "wait")
            : fish(170, 150, "#ff9a59", false, "bonk") + fish(232, 150, "#7cc8ff", true, "bonk") +
              `<text x="200" y="120" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="18" fill="#ffd166">BONK!</text>`}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;
  };

  const DEF = {
    id: "b2", kind: "boss",
    uses: ["art", "circuit", "boss"],
    css: `
      #s-hook .scene-label { background: var(--hot); color: #fff; }
      .xing .red, .xing .green { fill: #3b4758; }
      .xing.lit .red { animation: red 4s steps(1) infinite; }
      .xing.lit .green { animation: green 4s steps(1) infinite; }
      @keyframes red { 0% { fill: #ff4b3e; filter: drop-shadow(0 0 8px #ff4b3e); } 50% { fill: #3b4758; filter: none; } }
      @keyframes green { 0% { fill: #3b4758; } 50% { fill: #5fe08d; filter: drop-shadow(0 0 8px #5fe08d); } }
      .xing .go { animation: swim 4s linear infinite; }
      @keyframes swim { from { transform: translate(-40px, 150px); } to { transform: translate(440px, 150px); } }
      .xing .bonk { animation: bonk 1s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes bonk { 50% { transform: rotate(-14deg); } }
      .badge-scene .score { font: 800 26px var(--font-head); margin-top: 10px; }`,
    art: {
      crossing,
      win: () => crossing({ lit: true }) + `<div class="score">${Quest.t("b2.badge.stars", { stars: "⭐".repeat(DEF.stars || 3) })}</div>`
    },
    badge: {
      color: "#2f9e5f", scene: "win",
      art: `<rect x="100" y="64" width="40" height="96" rx="12" fill="#2d3540" stroke="#fff" stroke-width="3"/>
        <circle cx="120" cy="90" r="13" fill="#ff4b3e"/><circle cx="120" cy="132" r="13" fill="#5fe08d"/>
        <path d="M120 160 V176" stroke="#c3cbd3" stroke-width="8"/>`
    },
    scenes: [
      { type: "story", id: "hook", art: "crossing", label: "b2.label" },
      { type: "widget", id: "brief", widget: "boss-brief", next: "btn.letsBuild", config: { goals: GOALS } },
      { type: "widget", id: "play", widget: "boss", config: {
        parts: [
          { id: "B", type: "battery", x: 30, y: 390, cells: 2 },
          { id: "S", type: "switch", x: 40, y: 120, labelKey: "b2.play.main" },
          { id: "T", type: "switch2", x: 300, y: 110, labelKey: "b2.play.lever" },
          { id: "R", type: "bulb", x: 580, y: 150, tint: "red", labelKey: "b2.play.red" },
          { id: "G", type: "bulb", x: 580, y: 390, tint: "green", labelKey: "b2.play.green" }
        ],
        height: 520, load: { switches: { S: false, T: true } },
        help: ["sim.help", "sim.helpSwitch"],
        goals: GOALS, lit: "lampsOn", advise: "advise",
        win: ["b2.play.win", { t: "b2.play.test", mood: "happy" }]
      } },
      { type: "build", next: "btn.drawTime" },
      { type: "draw", stamps: ["sym.battery", "sym.switchOpen", "sym.switch2", "sym.lamp", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      red: board => { const l = lamps(board, true, true); return l.red && !l.green; },
      green: board => { const l = lamps(board, true, false); return l.green && !l.red; },
      notBoth: board => [true, false].every(T => { const l = lamps(board, true, T); return !(l.red && l.green); }),
      night: board => [true, false].every(T => { const l = lamps(board, false, T); return !l.red && !l.green; }) &&
        [true, false].some(T => { const l = lamps(board, true, T); return l.red || l.green; }),
      noShort: board => [true, false].every(S => [true, false].every(T => !lamps(board, S, T).short)),
      /* the lamps really shine right now (else "close the switch") */
      lampsOn: s => s.bulbs.R > LIT() || s.bulbs.G > LIT(),
      advise(s, board, api) {
        if (s.bulbs.R > LIT() && s.bulbs.G > LIT()) { api.say("b2.play.both"); return; }
        const up = lamps(board, true, true), down = lamps(board, true, false);
        if (up.green && !up.red && down.red && !down.green) api.say("b2.play.swapped");
      }
    }
  };
  Quest.mission(DEF);
})();
