/* Boss 1 · The Lighthouse — everything from Zone 1 in one circuit. Texts: i18n/<lang>/b1.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const GOALS = [
    { key: "b1.brief.goals.0", check: "cable" },
    { key: "b1.brief.goals.1", check: "bright" },
    { key: "b1.brief.goals.2", check: "backup" },
    { key: "b1.brief.goals.3", check: "oneSwitch" },
    { key: "b1.brief.goals.4", check: "noShort" }
  ];
  /* the board with the switch closed and lamps screwed in (overrides on top) */
  const full = (board, loose = {}) => board.solve({ switches: { S: true }, loose: Object.assign({ L1: false, L2: false }, loose) });

  let artId = 0;
  const lighthouse = ({ lit } = {}) => {
    const id = "b1lh" + (++artId);
    return `<svg viewBox="0 0 400 300" role="img" class="lh${lit ? " lit" : ""}">
      <defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff3a0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="300" rx="18" fill="#0b2c47"/>
      <g class="beam"><path d="M200 92 L420 30 L420 160Z" fill="url(#${id})"/><path d="M200 92 L-20 30 L-20 160Z" fill="url(#${id})" opacity=".6"/></g>
      <path d="M130 262 Q160 200 200 210 Q250 200 270 262Z" fill="#5b6470"/>
      <path d="M180 215 L188 110 H212 L220 215Z" fill="#f2f2f2"/>
      <path d="M183 180 H217 L215 160 H185Z M186 140 H214 L213 122 H187Z" fill="#e3463b"/>
      <rect x="184" y="98" width="32" height="12" fill="#2d3540"/>
      <rect class="lamp" x="189" y="80" width="10" height="18" rx="3"/><rect class="lamp" x="201" y="80" width="10" height="18" rx="3"/>
      <path d="M184 80 L200 66 L216 80Z" fill="#e3463b"/>
      <path class="wave" d="M0 250 Q40 200 90 230 Q120 180 160 240 L160 300 H0Z" fill="#3f7fd9" opacity=".85"/>
      <path d="M0 262 Q100 240 200 258 T400 252 V300 H0Z" fill="#c9a86a"/>
    </svg>`;
  };

  const DEF = {
    id: "b1", kind: "boss",
    uses: ["art", "circuit", "boss"],
    css: `
      #s-hook .scene-label { background: var(--hot); color: #fff; }
      svg.lh { width: 100%; height: auto; display: block; }
      .lh .lamp { fill: #3b4758; transition: fill .6s; }
      .lh.lit .lamp { fill: #ffe46b; filter: drop-shadow(0 0 12px #ffe46b); }
      .lh .beam { opacity: 0; transition: opacity 1s; }
      .lh.lit .beam { opacity: 1; animation: sweep 4s ease-in-out infinite; transform-origin: 200px 92px; }
      @keyframes sweep { 50% { transform: rotate(8deg); } }
      .lh .wave { animation: crash 3s ease-in-out infinite; }
      .lh.lit .wave { animation: none; opacity: .4; }
      @keyframes crash { 50% { transform: translate(14px, -10px); } }

      .badge-scene .score { font: 800 26px var(--font-head); margin-top: 10px; }`,
    art: {
      lighthouse,
      /* badge picture, with the star score from the boss quest under it */
      win: () => lighthouse({ lit: true }) + `<div class="score">${Quest.t("b1.badge.stars", { stars: "⭐".repeat(DEF.stars || 3) })}</div>`
    },
    badge: {
      color: "#ff7a59", scene: "win",
      art: `<path d="M84 150 L92 92 L106 120 L120 84 L134 120 L148 92 L156 150Z" fill="#ffe46b" stroke="#fff6b0" stroke-width="3"/>
        <circle cx="120" cy="84" r="6" fill="#ff7a59"/><circle cx="92" cy="92" r="5" fill="#7cc8ff"/><circle cx="148" cy="92" r="5" fill="#7cc8ff"/>`
    },
    scenes: [
      { type: "story", id: "hook", art: "lighthouse", label: "b1.label" },
      { type: "widget", id: "brief", widget: "boss-brief", next: "btn.letsBuild", config: { goals: GOALS } },
      { type: "widget", id: "play", widget: "boss", config: {
        parts: [
          { id: "B", type: "battery", x: 30, y: 350, cells: 2 },
          { id: "G", type: "clips", x: 30, y: 130 },
          { id: "S", type: "switch", x: 290, y: 40 },
          { id: "L1", type: "bulb", x: 330, y: 300, removable: true },
          { id: "L2", type: "bulb", x: 580, y: 300, removable: true }
        ],
        height: 480, load: { switches: { S: false } },
        help: ["sim.help", "sim.helpSwitch", "sim.helpBulb"],
        tray: { part: "G", items: [{ k: "coin", icon: "🪙", r: 0.05 }, { k: "key", icon: "🔑", r: 0.05 }, { k: "graphite", icon: "✏️", r: 2 }, { k: "duck", icon: "🦆", r: Infinity }, { k: "sock", icon: "🧦", r: Infinity }] },
        goals: GOALS, lit: "lampsOn", advise: "advise",
        win: ["b1.play.win", { t: "b1.play.test", mood: "happy" }]
      } },
      { type: "build", next: "btn.drawTime" },
      { type: "draw", stamps: ["sym.battery", "sym.lamp", "sym.switchOpen", "sym.wire", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      /* goal checks: (board) → true when met */
      cable(board) { const o = board.objects.G; return !!o && isFinite(o.r) && full(board).clips.G > 0.01; },
      bright(board) { const f = full(board); return !f.short && f.bulbs.L1 > 0.6 && f.bulbs.L2 > 0.6; },
      backup(board) { return !full(board).short && full(board, { L1: true }).bulbs.L2 > LIT() && full(board, { L2: true }).bulbs.L1 > LIT(); },
      oneSwitch(board) {
        const off = board.solve({ switches: { S: false }, loose: { L1: false, L2: false } });
        return full(board).maxB > LIT() && off.maxB < LIT() && !off.short;
      },
      noShort(board) { return !board.state.short && !full(board).short; },
      /* all goals met: are the lamps lit right now? */
      lampsOn(s) { return s.bulbs.L1 > 0.6 && s.bulbs.L2 > 0.6; },
      /* nudges while the kid builds */
      advise(s, board, api, reason) {
        const o = board.objects.G, f = full(board);
        if (o && !isFinite(o.r) && reason === "object") api.say("b1.play.blocked");
        else if (o && o.r > 1 && f.maxB > LIT() && f.maxB < 0.3) api.say("b1.play.weak");
      }
    }
  };
  Quest.mission(DEF);
})();
