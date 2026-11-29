/* Mission 7 · The One-Way Door — LEDs and diodes. Texts: i18n/<lang>/m07.js */
(function () {
  const LIT = () => CircuitBoard.LIT;

  /* the Jellyfish Gate: an arch with an LED sign and jellyfish */
  const gate = ({ lit } = {}) => {
    const dots = [];
    "VOLTOPIA".split("").forEach((c, i) => dots.push(`<circle class="led-dot" cx="${110 + i * 26}" cy="78" r="8" style="--d:${(i * .15).toFixed(2)}s;--c:${["#ff6b5e", "#5fe08d", "#7cc8ff", "#ffe46b"][i % 4]}"/>`));
    const jelly = (x, y, c, k) => `<g class="jelly" style="--d:${k}s" transform="translate(${x} ${y})">
        <path d="M-18 0 a18 16 0 0 1 36 0 z" fill="${c}" opacity=".85"/>
        <path d="M-12 0 q-3 14 2 24 M-4 0 q3 14 -2 26 M4 0 q-3 14 2 26 M12 0 q3 14 -2 24" stroke="${c}" stroke-width="3" fill="none" opacity=".7"/></g>`;
    return `<svg viewBox="0 0 400 300" role="img" class="gate${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m07.art.lit" : "m07.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#123f66" : "#0b2c47"}"/>
      <path d="M0 262 Q100 244 200 254 T400 250 V300 H0Z" fill="#c9a86a"/>
      <path d="M80 262 V110 Q200 30 320 110 V262 H280 V128 Q200 70 120 128 V262Z" fill="#6b4fa3"/>
      <rect x="96" y="62" width="208" height="32" rx="10" fill="#241a3a" stroke="#9b7fd6" stroke-width="3"/>
      ${dots.join("")}
      ${jelly(60, 150, "#ff9ad5", 0)}${jelly(345, 120, "#9ad8ff", .7)}${jelly(200, 170, "#ffd36b", 1.3)}
      ${lit ? "" : `<text x="200" y="215" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="16" fill="#ffd166">${Quest.t("sim.open")}?</text>`}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;
  };

  const REVERSED = [["B.p", "D.b", true], ["D.a", "B.n", true]], FORWARD = [["B.p", "D.a", true], ["D.b", "B.n", true]];

  Quest.mission({
    id: "m07", n: 7,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .gate .led-dot { fill: #3b4758; }
      .gate.lit .led-dot { fill: var(--c); filter: drop-shadow(0 0 6px var(--c)); animation: twinkle 1.6s ease-in-out infinite alternate; animation-delay: var(--d); }
      @keyframes twinkle { to { opacity: .55; } }
      .gate .jelly { animation: drift 4s ease-in-out infinite alternate; animation-delay: var(--d); }
      .gate:not(.lit) .jelly { opacity: .35; }
      @keyframes drift { to { transform: translateY(-14px); } }
      .door-tools { display: flex; justify-content: center; margin-top: 10px; }`,
    art: { gate },
    badge: {
      color: "#6b4fa3", scene: "gate",
      art: `<path d="M98 150 V96 a22 22 0 0 1 44 0 V150 Z" fill="#ff6b5e" stroke="#fff" stroke-width="3"/>
        <path d="M108 150 V170 M132 150 V162" stroke="#c3cbd3" stroke-width="5" stroke-linecap="round"/>
        <path d="M70 72 l12 10 M170 72 l-12 10 M62 104 h14 M164 104 h14" stroke="#ffe46b" stroke-width="5" stroke-linecap="round"/>`
    },
    scenes: [
      { type: "story", art: "gate" },
      { type: "widget", id: "door", widget: "door", next: "btn.gotIt" },
      { type: "cards", key: "m07.meet", items: [{ id: "bulb", art: "pic.bulb" }, { id: "led", art: "pic.led" }, { id: "legs", art: "sym.led" }], next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        help: ["sim.help", "sim.helpSwitch"],
        levels: [
          { name: "m07.play.l1name", intro: "m07.play.l1intro", hint: "m07.play.hint1", win: "m07.play.l1win", check: "one",
            parts: [
              { id: "B", type: "battery", x: 40, y: 300, cells: 2 },
              { id: "S", type: "switch", x: 310, y: 60 },
              { id: "D", type: "led", x: 560, y: 300, labelKey: "m07.play.red" }
            ] },
          { name: "m07.play.l2name", intro: "m07.play.l2intro", hint: "m07.play.hint2", win: "m07.play.l2win", check: "two",
            parts: [
              { id: "B", type: "battery", x: 40, y: 300, cells: 2 },
              { id: "D", type: "led", x: 360, y: 150, labelKey: "m07.play.red" },
              { id: "G", type: "led", x: 590, y: 150, tint: "green", labelKey: "m07.play.green" }
            ] }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["bulb", "💡"], ["led", "🔴"], ["same", "🟰"]], correct: "led" },
      { type: "draw", stamps: ["pic.led", "sym.led", "pic.battery", "pic.arrow", "sym.battery"] },
      { type: "badge" }
    ],

    hooks: {
      one(s, board, api) {
        if (s.leds.D > LIT()) { api.win(); return; }
        if (s.reversed.D) { api.say("m07.play.reversed"); return; }
        if (!board.switches.S && board.solve({ switches: { S: true } }).leds.D > LIT()) api.say("sim.closeit");
      },
      two(s, board, api) {
        if (s.leds.D > LIT() && s.leds.G > LIT()) { api.win(); return; }
        if (s.reversed.D || s.reversed.G) { api.say("m07.play.reversed"); return; }
        const inRow = s.find("D.b") === s.find("G.a") || s.find("G.b") === s.find("D.a");
        if (inRow && board.wires.length >= 3) api.say("m07.play.conga");
      }
    },

    widgets: {
      /* an LED on a battery, and a button to turn it around */
      door: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="sim"><svg></svg></div><div class="door-tools"><button class="btn small" type="button">${ctx.t("m07.door.flip")}</button></div>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = ctx.t("m07.door.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const board = new CircuitBoard(el.querySelector("svg"), {
            editable: false, width: 800, height: 300,
            parts: [{ id: "B", type: "battery", x: 60, y: 160, cells: 2 }, { id: "D", type: "led", x: 520, y: 160 }]
          });
          let forward = false, flips = 0;
          board.load({ wires: REVERSED });
          el.querySelector("button").onclick = () => {
            Quest.Sfx.snap();
            forward = !forward; flips++;
            board.load({ wires: forward ? FORWARD : REVERSED });
            ctx.say(forward ? "m07.door.lit" : "m07.door.dark");
            if (flips === 2) {
              hint.textContent = "★"; ctx.unlock();
              setTimeout(() => ctx.say("m07.door.done"), 2400);
            }
          };
        }
      }
    }
  });
})();
