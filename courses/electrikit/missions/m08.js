/* Mission 8 · Treasure Chest Alarm — buzzer + magnet (reed) switch. Texts: i18n/<lang>/m08.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const buzz = () => [0, .16, .32].forEach(w => Quest.Sfx.tone(196, .12, "square", .07, w));

  /* the treasure chest, with Pinchy sneaking up (dark) or an alarm light on top (lit) */
  const chestArt = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="chestart${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m08.art.lit" : "m08.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 250 Q100 232 200 244 T400 240 V300 H0Z" fill="#c9a86a"/>
      <rect x="120" y="160" width="160" height="86" rx="8" fill="#a4652c" stroke="#6e3f17" stroke-width="4"/>
      <path d="M116 162 Q200 100 284 162Z" fill="#c07a36" stroke="#6e3f17" stroke-width="4"/>
      <rect x="190" y="170" width="20" height="26" rx="4" fill="#ffd23a" stroke="#b88a00" stroke-width="3"/>
      <path d="M120 200 H280" stroke="#6e3f17" stroke-width="4"/>
      <g class="siren"><rect x="188" y="106" width="24" height="16" rx="4" fill="#3b4758"/><path class="beam" d="M200 112 L150 70 L250 70Z" fill="#ff6b5e" opacity="0"/><circle class="bulbr" cx="200" cy="104" r="9" fill="#5b2a2a"/></g>
      ${lit ? `<text x="300" y="120" font-family="Baloo 2, sans-serif" font-weight="800" font-size="20" fill="#ffe46b">BZZZ!</text>
               <g transform="translate(330 232)"><ellipse rx="22" ry="13" fill="#e2553b"/><circle cx="-8" cy="-14" r="4" fill="#fff"/><circle cx="8" cy="-14" r="4" fill="#fff"/></g>`
             : `<g class="crab" transform="translate(70 232)"><ellipse rx="22" ry="13" fill="#e2553b"/><circle cx="-8" cy="-16" r="4" fill="#fff"/><circle cx="8" cy="-16" r="4" fill="#fff"/>
                 <circle cx="-8" cy="-16" r="1.8" fill="#111"/><circle cx="8" cy="-16" r="1.8" fill="#111"/>
                 <path d="M-22 -2 q-14 -14 -4 -22 q6 6 2 10 M22 -2 q14 -14 4 -22 q-6 6 -2 10" fill="#e2553b" stroke="#b83a23" stroke-width="2"/></g>`}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;

  Quest.mission({
    id: "m08", n: 8,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .chestart.lit .beam { opacity: .6; animation: siren .5s steps(2) infinite; }
      .chestart.lit .bulbr { fill: #ff4b3e; filter: drop-shadow(0 0 8px #ff4b3e); }
      @keyframes siren { 50% { opacity: .15; } }
      .chestart .crab { animation: sneak 3s ease-in-out infinite alternate; }
      @keyframes sneak { to { transform: translate(104px, 232px); } }
      .chest-lab { display: grid; grid-template-columns: 1fr 240px; gap: 16px; align-items: start; }
      @media (max-width: 760px) { .chest-lab { grid-template-columns: 1fr; } }
      .chest-lab svg { width: 100%; height: auto; display: block; }
      .chest-lab .lid { transition: transform 1s cubic-bezier(.4,1.3,.5,1); transform-box: view-box; transform-origin: 270px 170px; }
      .chest-lab.open .lid { transform: rotate(100deg); }
      .chest-lab .spot { cursor: pointer; }
      .chest-lab .spot circle.ring { fill: rgba(255,228,107,.25); stroke: #ffe46b; stroke-width: 3; stroke-dasharray: 5 5; }
      .chest-lab .spot.on circle.ring { fill: #dff3ff; stroke: #3f7fd9; stroke-dasharray: none; }
      .chest-lab .waves { opacity: 0; } .chest-lab.buzzing .waves { opacity: 1; animation: siren .3s steps(2) infinite; }
      .chest-lab .ctrl { display: flex; flex-direction: column; gap: 10px; }
      .chest-lab .ctrl p { margin: 0; font-weight: 800; color: var(--on-bg-soft); }
      .chest-lab .ctrl .row { display: flex; gap: 8px; flex-wrap: wrap; }
      .chest-lab .ctrl .btn.ghost.on { background: var(--glow); color: var(--bg-deep); }`,
    art: { chest: chestArt },
    badge: {
      color: "#e2553b", scene: "chest",
      art: `<rect x="80" y="112" width="80" height="50" rx="6" fill="#a4652c" stroke="#fff" stroke-width="3"/><path d="M78 114 Q120 76 162 114Z" fill="#c07a36" stroke="#fff" stroke-width="3"/>
        <rect x="112" y="120" width="16" height="18" rx="3" fill="#ffd23a"/><circle cx="120" cy="66" r="11" fill="#ff4b3e"/>
        <path d="M96 58 l-10 -8 M144 58 l10 -8 M120 46 v-10" stroke="#ffe46b" stroke-width="4" stroke-linecap="round"/>`
    },
    scenes: [
      { type: "story", art: "chest" },
      { type: "widget", id: "sensor", widget: "sensor", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", next: "btn.gotIt", config: {
        levels: [
          { name: "m08.play.l1name", intro: "m08.play.l1intro", hint: "m08.play.hint1", win: "m08.play.l1win", check: "buzz",
            help: ["sim.help", "sim.helpSwitch"],
            parts: [
              { id: "B", type: "battery", x: 40, y: 300 },
              { id: "S", type: "switch", x: 310, y: 60 },
              { id: "Z", type: "buzzer", x: 560, y: 300 }
            ] },
          { name: "m08.play.l2name", intro: "m08.play.l2intro", hint: "m08.play.hint2", win: "m08.play.l2win", check: "alarm",
            parts: [
              { id: "B", type: "battery", x: 40, y: 300 },
              { id: "R", type: "reed", x: 300, y: 110 },
              { id: "Z", type: "buzzer", x: 560, y: 300 }
            ] }
        ]
      } },
      { type: "widget", id: "chest", widget: "chest", next: "btn.realKit" },
      { type: "build" },
      { type: "mystery", opts: [["stronger", "💪"], ["other", "🔄"], ["magic", "🪄"]], correct: "other" },
      { type: "draw", stamps: ["pic.magnet", "pic.reed", "pic.buzzer", "pic.battery", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      buzz(s, board, api) {
        if (s.buzzers.Z > LIT()) { api.win(); return; }
        if (!board.switches.S && board.solve({ switches: { S: true } }).buzzers.Z > LIT()) api.say("sim.closeit");
      },
      alarm(s, board, api) {
        const near = board.solve({ switches: { R: true } }).buzzers.Z > LIT();
        const away = board.solve({ switches: { R: false } }).buzzers.Z > LIT();
        if (away) { api.say("m08.play.noReed"); return; }
        if (near && board.switches.R) api.win();
        else if (near) api.say("m08.play.testIt");
      }
    },

    widgets: {
      /* the magnet switch on its own: bring the magnet close, then take it away */
      sensor: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="sim"><svg></svg></div><p class="sim-help">${ctx.t("sim.magnetAria")}</p>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = ctx.t("m08.sensor.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const seen = new Set();
          const board = new CircuitBoard(el.querySelector("svg"), {
            editable: false, width: 800, height: 360,
            parts: [{ id: "B", type: "battery", x: 40, y: 220 }, { id: "R", type: "reed", x: 300, y: 90 }, { id: "Z", type: "buzzer", x: 570, y: 220 }],
            onChange(s, why) {
              if (why !== "magnet") return;
              const way = board.switches.R ? "near" : "away";
              ctx.say(`m08.sensor.${way}`);
              seen.add(way);
              if (seen.size === 2 && !hint.dataset.done) {
                hint.dataset.done = "1"; hint.textContent = "★"; ctx.unlock();
                setTimeout(() => ctx.say("m08.sensor.done"), 2600);
              }
            }
          });
          board.load({ wires: [["B.p", "R.a", true], ["R.b", "Z.a", true], ["Z.b", "B.n", true]], switches: { R: false } });
        }
      },

      /* the chest seen from the side: choose where the sensor goes, then open and close the lid */
      chest: {
        mount(el, cfg, ctx) {
          // magnet on the lid: near spot "front" when closed, near spot "back" when the lid has swung open
          const SPOTS = { front: [164, 186], back: [326, 70], bottom: [210, 246] };
          el.innerHTML = `<div class="chest-lab">
            <div class="panel"><svg viewBox="0 0 400 270" role="img">
              <path d="M0 236 H400" stroke="#c9a86a" stroke-width="8"/>
              <rect x="320" y="58" width="12" height="178" fill="#8a5a2b"/>
              <rect x="150" y="170" width="120" height="62" rx="6" fill="#a4652c" stroke="#6e3f17" stroke-width="4"/>
              <rect x="196" y="190" width="18" height="22" rx="3" fill="#ffd23a"/>
              <g class="lid"><rect x="150" y="150" width="120" height="20" rx="5" fill="#c07a36" stroke="#6e3f17" stroke-width="4"/>
                <rect x="152" y="140" width="12" height="10" fill="#e23b3b"/><rect x="164" y="140" width="12" height="10" fill="#3f7fd9"/></g>
              <circle cx="270" cy="170" r="5" fill="#6e3f17"/>
              ${Object.entries(SPOTS).map(([k, [x, y]]) => `<g class="spot" data-spot="${k}" role="button" tabindex="0" aria-label="${ctx.t("m08.chest.spots." + k)}">
                <circle class="ring" cx="${x}" cy="${y}" r="16"/><rect class="reed" x="${x - 12}" y="${y - 5}" width="24" height="10" rx="5" fill="#9cc1d8" opacity="0"/></g>`).join("")}
              <g class="waves" transform="translate(56 120)"><rect x="-22" y="-16" width="44" height="32" rx="8" fill="#23262b"/>
                <path d="M30 -12 q8 12 0 24 M40 -20 q14 20 0 40 M-30 -12 q-8 12 0 24 M-40 -20 q-14 20 0 40" stroke="#ffe46b" stroke-width="4" fill="none" stroke-linecap="round"/></g>
            </svg></div>
            <div class="ctrl"><p>${ctx.t("m08.chest.pick")}</p><div class="row spots">${Object.keys(SPOTS).map(k =>
              `<button class="btn small ghost" type="button" data-spot="${k}">${ctx.t("m08.chest.spots." + k)}</button>`).join("")}</div>
              <p>${ctx.t("m08.chest.lid")}</p><button class="btn small" type="button" data-lid disabled>${ctx.t("m08.chest.open")}</button></div>
          </div>`;
          const lab = el.querySelector(".chest-lab"), lidBtn = el.querySelector("[data-lid]");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = ctx.t("m08.chest.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          let spot = null, open = false, solved = false;
          function test() {
            const buzzing = (spot === "front" && !open) || (spot === "back" && open);
            if (buzzing && !lab.classList.contains("buzzing")) buzz();
            lab.classList.toggle("buzzing", buzzing);
            if (spot === "bottom") ctx.say("m08.chest.bottom");
            else if (spot === "front") ctx.say(open ? "m08.chest.frontOpen" : "m08.chest.frontClosed");
            else if (!open) ctx.say("m08.chest.backClosed");
            else {
              ctx.say("m08.chest.backOpen");
              if (!solved) {
                solved = true; hint.textContent = "★"; ctx.unlock(); ctx.react("jump");
                setTimeout(() => ctx.say("m08.chest.done"), 3200);
              }
            }
          }
          function place(k) {
            spot = k; Quest.Sfx.pop();
            el.querySelectorAll("[data-spot]").forEach(n => n.classList.toggle("on", n.dataset.spot === k));
            el.querySelectorAll(".spot .reed").forEach(r => r.setAttribute("opacity", r.parentNode.dataset.spot === k ? 1 : 0));
            lidBtn.disabled = false;
            test();
          }
          el.addEventListener("click", e => { const s = e.target.closest("[data-spot]"); if (s) place(s.dataset.spot); });
          el.addEventListener("keydown", e => { const s = e.target.closest(".spot"); if (s && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); place(s.dataset.spot); } });
          lidBtn.onclick = () => {
            open = !open; Quest.Sfx.snap();
            lab.classList.toggle("open", open);
            lidBtn.textContent = ctx.t(open ? "m08.chest.close" : "m08.chest.open");
            setTimeout(test, 700);
          };
        }
      }
    }
  });
})();
