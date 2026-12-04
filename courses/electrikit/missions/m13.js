/* Mission 13 · Sun Catcher — a solar panel turns light into electricity. Texts: i18n/<lang>/m13.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  /* the on-screen panel: max push in full sun (in board units). A little more than one bulb's worth,
     so it can light an LED in full sun but not under a cloud. */
  const PANEL = { id: "P", type: "solar", x: 40, y: 330, level: 0.5, max: 1.5 };

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "m13.panel": `<path d="M24 30 H116 L128 82 H12Z" fill="#1f3f7a" stroke="#c3cbd3" stroke-width="4" stroke-linejoin="round"/>
      <path d="M56 30 L50 82 M86 30 L92 82 M18 56 H122" stroke="#7cc8ff" stroke-width="2.5"/><path d="M70 82 V100 M50 100 H90" stroke="#9aa3ad" stroke-width="5" stroke-linecap="round"/>`,
    "m13.sun": `<circle cx="70" cy="55" r="24" fill="#ffd23a" stroke="#f2a516" stroke-width="3"/>
      <path d="M70 12 v14 M70 84 v14 M27 55 h14 M99 55 h14 M40 25 l10 10 M90 75 l10 10 M100 25 l-10 10 M50 75 l-10 10" stroke="#ffd23a" stroke-width="5" stroke-linecap="round"/>`,
    "m13.moon": `<path d="M84 18 a38 38 0 1 0 22 66 a30 30 0 1 1 -22 -66z" fill="#e9eff4" stroke="#9aa3ad" stroke-width="3"/><circle cx="62" cy="62" r="5" fill="#c3cbd3"/><circle cx="74" cy="80" r="3" fill="#c3cbd3"/>`
  });

  /* the Sun Dome: a greenhouse dome on Voltopia's highest reef, close to the surface. Lit: solar roof sparkling. */
  const dome = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="sundome${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m13.art.lit" : "m13.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#1d74a3" : "#0b2c47"}"/>
      <path d="M0 26 Q50 14 100 26 T200 26 T300 26 T400 26 V0 H0Z" fill="${lit ? "#9ad8ff" : "#24506f"}" opacity=".8"/>
      <g class="rays">${[60, 150, 250, 340].map((x, i) => `<path d="M${x} 26 L${x - 40 + i * 6} 300 L${x + 10 + i * 6} 300 L${x + 26} 26Z" fill="#fff6b0" opacity="${lit ? .16 : .05}"/>`).join("")}</g>
      <circle cx="330" cy="14" r="${lit ? 22 : 18}" fill="${lit ? "#ffd23a" : "#4f6f88"}"/>
      <path d="M0 256 Q100 236 200 248 T400 244 V300 H0Z" fill="#c9a86a"/>
      <path d="M110 250 V200 a90 90 0 0 1 180 0 V250Z" fill="#7a8592" stroke="#5b6470" stroke-width="4"/>
      ${[0, 1, 2, 3, 4].map(i => { const a = (-150 + i * 30) * Math.PI / 180, x = 200 + Math.cos(a) * 70, y = 196 + Math.sin(a) * 70;
          return `<rect class="cell" x="${(x - 16).toFixed(0)}" y="${(y - 10).toFixed(0)}" width="32" height="20" rx="3" transform="rotate(${-60 + i * 30} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }).join("")}
      ${[0, 1, 2].map(i => `<rect class="win" x="${138 + i * 46}" y="206" width="32" height="34" rx="6"/>`).join("")}
      <path d="M40 250 q-8 -40 4 -70 q10 30 4 70z M70 250 q6 -50 -6 -80 q-14 40 -2 80z" fill="#2f8f5b"/>
      <path d="M330 250 q-8 -40 4 -70 q10 30 4 70z" fill="#2f8f5b"/>
      ${lit ? `<g class="spark"><path d="M206 120 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" fill="#fff"/><path d="M262 148 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" fill="#fff"/></g>`
            : `<text x="200" y="290" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#ffd166">🔋 0 %</text>`}
    </svg>`;

  const motorOn = s => Math.abs(s.motors.M || 0) > LIT();

  Quest.mission({
    id: "m13", n: 13,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .sundome .cell { fill: #2d3540; stroke: #9aa3ad; stroke-width: 2; }
      .sundome.lit .cell { fill: #1f3f7a; stroke: #7cc8ff; }
      .sundome .win { fill: #2d3540; transition: fill .8s; }
      .sundome.lit .win { fill: #ffe46b; filter: drop-shadow(0 0 8px #ffe46b); }
      .sundome.lit .rays { animation: shimmer 3s ease-in-out infinite alternate; }
      @keyframes shimmer { to { opacity: .55; } }
      .sundome .spark { animation: twinkle 1.2s ease-in-out infinite alternate; }
      @keyframes twinkle { to { opacity: .2; } }`,
    art: { dome },
    badge: {
      color: "#f2a516", scene: "dome",
      art: `<circle cx="120" cy="84" r="20" fill="#ffd23a"/><path d="M120 52 v-10 M120 116 v0 M88 84 h-10 M152 84 h10 M97 61 l-7 -7 M143 61 l7 -7" stroke="#ffd23a" stroke-width="5" stroke-linecap="round"/>
        <path d="M86 112 H154 L164 150 H76Z" fill="#1f3f7a" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M108 112 L104 150 M132 112 L136 150 M80 131 H160" stroke="#7cc8ff" stroke-width="2"/>`
    },
    scenes: [
      { type: "story", art: "dome" },
      { type: "cards", key: "m13.inside", items: [{ id: "silicon", art: "m13.panel" }, { id: "light", art: "m13.sun" }, { id: "row", art: "pic.arrow" }], next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        help: ["sim.help", "m13.play.helpSun"],
        levels: [
          { name: "m13.play.l1name", intro: "m13.play.l1intro", hint: "m13.play.hint1", win: "m13.play.l1win", check: "spin",
            parts: [PANEL, { id: "M", type: "motor", x: 560, y: 330, labelKey: "m13.play.motor" }] },
          { name: "m13.play.l2name", intro: "m13.play.l2intro", hint: "m13.play.hint2", win: "m13.play.l2win", check: "led",
            parts: [PANEL, { id: "D", type: "led", x: 560, y: 330 }] }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["same", "🌕"], ["slow", "🐌"], ["nothing", "🚫"]], correct: "nothing" },
      { type: "draw", stamps: ["m13.panel", "m13.sun", "m13.moon", "pic.arrow", "pic.led"] },
      { type: "badge" }
    ],

    hooks: {
      /* level 1: the motor spins in full sun */
      spin(s, board, api) {
        const sun = board.level("P");
        const works = motorOn(board.solve({ levels: { P: 1 } }));
        if (!works) return;
        if (sun >= 1 && motorOn(s)) api.win();
        else if (sun > 0) api.say("m13.play.cloudy");
        else api.say("m13.play.dark");
      },
      /* level 2: the LED glows (only full sun gives it enough push) */
      led(s, board, api) {
        if ((s.leds.D || 0) > LIT()) { api.win(); return; }
        const full = board.solve({ levels: { P: 1 } });
        if (full.reversed.D) api.say("m13.play.reversed");
        else if (full.leds.D > LIT()) api.say(board.level("P") > 0 ? "m13.play.moreSun" : "m13.play.dark");
      }
    }
  });
})();
