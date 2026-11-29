/* Mission 5 · Conga Line vs Octopus Arms — series vs parallel. Texts: i18n/<lang>/m05.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const PARTS = () => [
    { id: "B", type: "battery", x: 40, y: 300, cells: 2 },
    { id: "L1", type: "bulb", x: 330, y: 170, removable: true },
    { id: "L2", type: "bulb", x: 580, y: 170, removable: true }
  ];
  const SERIES = [["B.p", "L1.a", true], ["L1.b", "L2.a", true], ["L2.b", "B.n", true]];
  const PARALLEL = [["B.p", "L1.a", true], ["B.p", "L2.a", true], ["L1.b", "B.n", true], ["L2.b", "B.n", true]];

  const hall = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="hall${lit ? " lit" : ""}">
      <rect width="400" height="300" rx="18" fill="#0b2c47"/>
      <path d="M60 230 V120 Q200 30 340 120 V230Z" fill="#c4577a"/>
      <path d="M90 230 V130 Q200 60 310 130 V230Z" fill="#7a2f4c"/>
      <g class="floor">${Array.from({ length: 8 }, (_, i) => `<rect x="${90 + i * 27.5}" y="200" width="27.5" height="30"/>`).join("")}</g>
      <line x1="130" y1="84" x2="130" y2="118" stroke="#9aa3ad" stroke-width="3"/><circle class="lampg" cx="130" cy="128" r="14"/>
      <line x1="270" y1="84" x2="270" y2="118" stroke="#9aa3ad" stroke-width="3"/><circle class="lampg" cx="270" cy="128" r="14"/>
      <g class="dancer"><path d="M150 198 q16 -14 32 0 q-16 14 -32 0z M182 198 l10 -8 v16z" fill="#ff9a59"/></g>
      <g class="dancer"><path d="M222 198 q16 -14 32 0 q-16 14 -32 0z M222 198 l-10 -8 v16z" fill="#7cc8ff"/></g>
      <path d="M0 250 Q80 232 160 246 T400 242 V300 H0Z" fill="#c9a86a"/>
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;

  Quest.mission({
    id: "m05", n: 5,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .hall .lampg { fill: #3b4758; transition: fill .8s; }
      .hall.lit .lampg { fill: #ffe46b; filter: drop-shadow(0 0 14px #ffe46b); }
      .hall .floor rect { fill: #24456b; transition: fill .8s; }
      .hall.lit .floor rect:nth-child(odd) { fill: #ff7a59; } .hall.lit .floor rect:nth-child(even) { fill: #7cc8ff; }
      .hall.lit .dancer { animation: dance .6s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center bottom; }
      .hall.lit .dancer:nth-of-type(2) { animation-delay: .3s; }
      @keyframes dance { from { transform: rotate(-10deg) translateY(0); } to { transform: rotate(10deg) translateY(-8px); } }
      .sim-pair .note { color: var(--on-bg-soft); font-weight: 700; margin: 0 0 6px; }`,
    art: { hall },
    badge: {
      color: "#c4577a", scene: "hall",
      art: `<circle cx="95" cy="108" r="20" fill="#ffe46b"/><circle cx="145" cy="108" r="20" fill="#ffe46b"/>
        <path d="M85 132 h20 M135 132 h20" stroke="#c3cbd3" stroke-width="8"/><path d="M60 160 Q120 140 180 160" stroke="#ff7a59" stroke-width="6" fill="none"/>`
    },
    scenes: [
      { type: "story", art: "hall" },
      { type: "widget", id: "compare", widget: "compare", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        parts: PARTS(), help: ["sim.help", "sim.helpBulb"],
        levels: [
          { name: "m05.play.l1name", intro: "m05.play.l1intro", hint: "m05.play.hint1", win: "m05.play.l1win", check: "series" },
          { name: "m05.play.l2name", intro: "m05.play.l2intro", hint: "m05.play.hint2", win: "m05.play.l2win", check: "parallel" }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["series", "🐛"], ["parallel", "🐙"], ["magic", "🪄"]], correct: "parallel" },
      { type: "draw", stamps: ["pic.battery", "pic.bulb", "sym.battery", "sym.lamp", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      /* both bulbs lit: which way are they wired? (shared by both levels) */
      series(s, board, api) { judge(s, board, api, "series"); },
      parallel(s, board, api) { judge(s, board, api, "parallel"); }
    },

    widgets: {
      /* two ready-made circuits side by side: unscrew a bulb in each and compare */
      compare: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="sim-pair">
            <div><h3>${ctx.t("m05.compare.series")}</h3><p class="note">${ctx.t("m05.compare.seriesNote")}</p><div class="sim"><svg></svg></div></div>
            <div><h3>${ctx.t("m05.compare.parallel")}</h3><p class="note">${ctx.t("m05.compare.parallelNote")}</p><div class="sim"><svg></svg></div></div>
          </div><p class="sim-help">${ctx.t("sim.helpBulb")}</p>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = ctx.t("m05.compare.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          let seenSeries = false, seenParallel = false;
          const check = () => {
            if (!(seenSeries && seenParallel)) return;
            ctx.unlock(); hint.textContent = "★";
            setTimeout(() => ctx.say("m05.compare.done"), 2600);
          };
          const [a, b] = el.querySelectorAll("svg");
          const series = new CircuitBoard(a, { editable: false, parts: PARTS(), onChange(s, why) {
            if (why !== "bulb" || seenSeries) return;
            if (series.loose.L1 || series.loose.L2) { seenSeries = true; ctx.say("m05.compare.seriesOff"); check(); }
          } });
          const parallel = new CircuitBoard(b, { editable: false, parts: PARTS(), onChange(s, why) {
            if (why !== "bulb" || seenParallel) return;
            if (parallel.loose.L1 !== parallel.loose.L2 && s.maxB > LIT()) { seenParallel = true; ctx.say("m05.compare.parallelOff"); check(); }
          } });
          series.load({ wires: SERIES });
          parallel.load({ wires: PARALLEL });
        }
      }
    }
  });

  function judge(s, board, api, want) {
    const b1 = s.bulbs.L1, b2 = s.bulbs.L2, on1 = b1 > LIT(), on2 = b2 > LIT();
    if (!on1 && !on2) {
      if ((s.find("L1.a") === s.find("L1.b") || s.find("L2.a") === s.find("L2.b")) && board.wires.length > 1) api.say("sim.bypass");
      return;
    }
    if (on1 !== on2) { if (!board.loose.L1 && !board.loose.L2) api.say("m05.play.oneBulb"); return; }
    const bright = b1 > .9 && b2 > .9, dim = b1 < .5 && b2 < .5;
    if (want === "series") { if (dim) api.win(); else if (bright) api.say("m05.play.wrongParallel"); }
    else { if (bright) api.win(); else if (dim) api.say("m05.play.wrongSeries"); }
  }
})();
