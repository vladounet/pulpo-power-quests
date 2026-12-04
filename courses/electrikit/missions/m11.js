/* Mission 11 · The Flow Counter — current and the ammeter. Texts: i18n/<lang>/m11.js
   Reuses the water-slide picture from Mission 10: current = how many kids go down each second.
   Safety moment: the ammeter goes IN the loop, never straight across the battery (a short circuit). */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const INK = `stroke="#1d2b3a" stroke-width="4" stroke-linecap="round" fill="none"`;

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "m11.ameter": `<rect x="14" y="10" width="112" height="90" rx="12" fill="#8fdc6a" stroke="#4f9a32" stroke-width="3"/>
      <rect x="26" y="18" width="88" height="52" rx="8" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="2"/>
      <path d="M40 62 A30 30 0 0 1 100 62" ${INK.replace('stroke-width="4"', 'stroke-width="2.5"')}/><path d="M70 62 L60 36" stroke="#e23b3b" stroke-width="3" stroke-linecap="round"/>
      <text x="70" y="50" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="14" fill="#9cc1d8">A</text>
      <circle cx="38" cy="86" r="8" fill="#e23b3b"/><circle cx="102" cy="86" r="8" fill="#23262b"/>`,
    "m11.symA": `<path d="M10 55 H42 M98 55 H130" ${INK}/><circle cx="70" cy="55" r="28" ${INK}/>
      <text x="70" y="66" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#1d2b3a">A</text>`,
    "m11.slide": `<rect x="14" y="20" width="16" height="84" fill="#9aa3ad"/><path d="M14 40 h16 M14 60 h16 M14 80 h16" stroke="#6d7781" stroke-width="3"/>
      <path d="M30 22 C70 22 80 98 130 98" fill="none" stroke="#ff7a59" stroke-width="10" stroke-linecap="round"/><path d="M30 22 C70 22 80 98 130 98" fill="none" stroke="#7cc8ff" stroke-width="3"/>
      <circle cx="58" cy="34" r="7" fill="#ffd166"/>`,
    "m11.counter": `<rect x="30" y="14" width="80" height="54" rx="10" fill="#1d2b3a" stroke="#9cc1d8" stroke-width="3"/>
      <text x="70" y="54" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#5fe08d">3</text>
      <path d="M50 68 V100 M90 68 V100" stroke="#9aa3ad" stroke-width="6"/><path d="M20 96 H120" stroke="#3fa9f5" stroke-width="8" stroke-linecap="round"/>`,
    "m11.kid": `<circle cx="70" cy="62" r="34" fill="none" stroke="#ff7a59" stroke-width="12"/><circle cx="70" cy="40" r="14" fill="#ffd166"/>
      <circle cx="65" cy="38" r="2" fill="#1d2b3a"/><circle cx="75" cy="38" r="2" fill="#1d2b3a"/><path d="M64 45 q6 5 12 0" stroke="#1d2b3a" stroke-width="2" fill="none"/>`
  });

  /* the Lazy River: a loop-shaped ride with a counting gate; lit = lamps on, water flowing, rings floating */
  const LOOP = "M90 150 C90 100 130 90 200 90 C270 90 310 100 310 150 C310 200 270 214 200 214 C130 214 90 200 90 150Z";
  const river = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="river${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m11.art.lit" : "m11.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 250 Q100 232 200 242 T400 238 V300 H0Z" fill="#c9a86a"/>
      <path d="${LOOP}" fill="#c9a86a" stroke="#5b6470" stroke-width="40"/>
      <path class="water" d="${LOOP}" fill="none" stroke="${lit ? "#3fa9f5" : "#24456b"}" stroke-width="28"/>
      <path d="${LOOP}" fill="#2f8f5b" transform="translate(200 152) scale(.62) translate(-200 -152)"/>
      ${lit ? [0, 1, 2, 3, 4].map(i => `<g><circle r="10" fill="none" stroke="${["#ff7a59", "#ffd166", "#ff9ad5", "#5fe08d", "#c77dff"][i]}" stroke-width="6"/>
        <animateMotion dur="7s" begin="-${(i * 1.4).toFixed(1)}s" repeatCount="indefinite" path="${LOOP}"/></g>`).join("") : ""}
      <path d="M176 60 V96 M224 60 V96" stroke="#7a8592" stroke-width="6"/>
      <rect x="164" y="30" width="72" height="36" rx="8" fill="#1d2b3a" stroke="#9cc1d8" stroke-width="3"/>
      <text x="200" y="56" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22" fill="${lit ? "#5fe08d" : "#3b4758"}">${lit ? "★ 3 ★" : "0"}</text>
      ${[[70, 110], [330, 110], [70, 200], [330, 200], [200, 238]].map(([x, y]) => `<path d="M${x} ${y} V${y - 34}" stroke="#7a8592" stroke-width="4"/><circle class="lamp" cx="${x}" cy="${y - 38}" r="7"/>`).join("")}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M372 300 Q380 250 366 220 Q358 256 362 300Z" fill="#2f8f5b"/>
    </svg>`;

  /* the explainer: a whole loop as a water park. Lift (battery) → slide 1 → slide 2 → river back to the lift.
     Kids go round at the same pace everywhere; three counters can be tapped. */
  const RIDE = "M110 330 V90 H130 C200 90 220 150 290 150 H470 C540 150 560 250 640 250 H690 C720 250 720 330 690 330 Z";
  const GATES = { A: [200, 112], B: [380, 150], C: [420, 330] };
  function rideSVG(read) {
    const t = Quest.t;
    const kids = Array.from({ length: 10 }, (_, i) => `<g><circle r="11" fill="${["#ffd166", "#ff9ad5", "#7cc8ff", "#5fe08d", "#ff7a59"][i % 5]}" stroke="#fff" stroke-width="2"/>
      <animateMotion dur="10s" begin="-${i}s" repeatCount="indefinite" path="${RIDE}"/></g>`).join("");
    const gate = (g, [x, y]) => `<g class="gate" data-g="${g}" role="button" tabindex="0" aria-label="${t("m11.river.gateAria", { g })}">
      <path d="M${x - 26} ${y + 4} V${y - 54} M${x + 26} ${y + 4} V${y - 54}" stroke="#9aa3ad" stroke-width="6"/>
      <rect x="${x - 50}" y="${y - 104}" width="100" height="54" rx="10" fill="#1d2b3a" stroke="${read[g] ? "#5fe08d" : "#ffe46b"}" stroke-width="4"/>
      <text x="${x}" y="${y - 70}" text-anchor="middle" font-size="${read[g] ? 26 : 30}" fill="${read[g] ? "#5fe08d" : "#ffe46b"}">${read[g] ? t("m11.river.perSec") : "?"}</text>
      <circle cx="${x - 50}" cy="${y - 104}" r="15" fill="#f6b90b"/><text x="${x - 50}" y="${y - 97}" text-anchor="middle" font-size="18" fill="#1d2b3a">${g}</text></g>`;
    return `<g font-family="Baloo 2, sans-serif" font-weight="800">
      <path d="M80 340 H730" stroke="#c9a86a" stroke-width="16"/>
      <path d="${RIDE}" fill="none" stroke="#3fa9f5" stroke-width="26" stroke-linejoin="round" opacity=".55"/>
      <path d="M130 90 C200 90 220 150 290 150 M470 150 C540 150 560 250 640 250" fill="none" stroke="#ff7a59" stroke-width="12" stroke-linecap="round"/>
      <rect x="86" y="80" width="48" height="256" rx="6" fill="#2d3540"/><rect x="86" y="230" width="48" height="106" rx="6" fill="#f6b90b"/>
      ${[110, 140, 170, 200].map(y => `<path d="M92 ${y} H128" stroke="#7a8592" stroke-width="4"/>`).join("")}
      <text x="110" y="376" text-anchor="middle" font-size="24" fill="#ffe46b">${t("m11.river.lift")}</text>
      <text x="215" y="160" text-anchor="middle" font-size="24" fill="#ffb3a8">${t("m11.river.slide1")}</text>
      <text x="610" y="185" text-anchor="middle" font-size="24" fill="#ffb3a8">${t("m11.river.slide2")}</text>
      <text x="560" y="372" text-anchor="middle" font-size="24" fill="#9ad8ff">${t("m11.river.river")}</text>
      ${kids}
      ${Object.entries(GATES).map(([g, p]) => gate(g, p)).join("")}
    </g>`;
  }

  /* positions on the play board */
  const BAT = { id: "B", type: "battery", x: 40, y: 320, cells: 2 };
  const AM = { id: "A", type: "ameter", x: 300, y: 40 };
  const offBattery = (s, x) => s.find(x) !== s.find("B.p") && s.find(x) !== s.find("B.n");

  Quest.mission({
    id: "m11", n: 11,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .river .lamp { fill: #3b4758; transition: fill .8s; }
      .river.lit .lamp { fill: #ffe46b; filter: drop-shadow(0 0 6px #ffe46b); }
      .river.lit .water { stroke-dasharray: 18 12; animation: m11flow .9s linear infinite; }
      @keyframes m11flow { to { stroke-dashoffset: -30; } }
      .ridelab svg { width: 100%; height: auto; display: block; }
      .ridelab .gate { cursor: pointer; }
      .ridelab .gate:hover rect, .ridelab .gate:focus rect { filter: brightness(1.4); }
      .nearmiss .choice { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 12px; }
      .nearmiss .btn.stop { background: #e23b3b; color: #fff; font-size: 1.25em; }
      .nearmiss .rule { margin: 14px auto 0; max-width: 560px; text-align: center; font-weight: 800; font-size: 1.2em; line-height: 1.4;
        background: #ffe46b; color: #1d2b3a; border-radius: 16px; padding: 12px 16px; box-shadow: 0 0 0 4px #e23b3b; }
      .nearmiss .rule[hidden], .nearmiss [hidden] { display: none; }`,
    art: { river },
    badge: {
      color: "#2b9a8f", scene: "river",
      art: `<circle cx="120" cy="118" r="44" fill="none" stroke="#3fa9f5" stroke-width="14"/>
        <path d="M150 90 l12 -4 l-2 13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <rect x="96" y="96" width="48" height="40" rx="8" fill="#f3f9fd" stroke="#fff" stroke-width="2"/>
        <path d="M106 128 A14 14 0 0 1 134 128" fill="none" stroke="#1d2b3a" stroke-width="3"/><path d="M120 128 L112 112" stroke="#e23b3b" stroke-width="3" stroke-linecap="round"/>
        <text x="120" y="108" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="11" fill="#2b9a8f">A</text>`
    },
    scenes: [
      { type: "story", art: "river" },
      { type: "widget", id: "river", widget: "ride", next: "btn.gotIt" },
      { type: "widget", id: "oops", widget: "nearmiss", next: "btn.gotIt" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        nominal: 3, help: ["sim.help", "m11.play.help"],
        levels: [
          { name: "m11.play.l1name", intro: "m11.play.l1intro", hint: "m11.play.hint1", win: "m11.play.l1win", check: "one",
            parts: [BAT, AM, { id: "L", type: "bulb", x: 580, y: 250 }] },
          { name: "m11.play.l2name", intro: "m11.play.l2intro", hint: "m11.play.hint2", win: "m11.play.l2win", check: "two",
            parts: [BAT, AM, { id: "L1", type: "bulb", x: 360, y: 320 }, { id: "L2", type: "bulb", x: 600, y: 320 }] },
          { name: "m11.play.l3name", intro: "m11.play.l3intro", hint: "m11.play.hint3", win: "m11.play.l3win", check: "three",
            parts: [BAT, AM, { id: "L1", type: "bulb", x: 360, y: 320 }, { id: "L2", type: "bulb", x: 600, y: 320 }],
            load: { wires: [["B.p", "L1.a", true], ["L2.b", "B.n", true]] } }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["less", "🐢"], ["same", "🟰"], ["more", "🚀"]], correct: "less" },
      { type: "draw", stamps: ["m11.slide", "m11.counter", "m11.kid", "pic.battery", "pic.bulb", "m11.ameter", "m11.symA", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      one(s, board, api) {
        const lit = s.bulbs.L > LIT(), a = s.meters.A;
        if (lit && a > .25) api.win();
        else if (lit) api.say("m11.play.notInLoop");
      },
      two(s, board, api) {
        const b1 = s.bulbs.L1, b2 = s.bulbs.L2, a = s.meters.A;
        if (b1 <= LIT() || b2 <= LIT()) return;
        if (b1 > .9 && b2 > .9) api.say("m11.play.parallel");
        else if (a < .05) api.say("m11.play.notInLoop");
        else if (b1 < .5 && b2 < .5) api.win();
      },
      three(s, board, api) {
        const lit = s.bulbs.L1 > LIT() && s.bulbs.L2 > LIT(), a = s.meters.A;
        if (!lit) return;
        if (a > .1 && offBattery(s, "A.a") && offBattery(s, "A.b")) api.win();
        else api.say("m11.play.notInLoop");
      }
    },

    widgets: {
      /* the water-park loop with three flow counters to tap */
      ride: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          el.innerHTML = `<div class="ridelab"><div class="panel"><svg viewBox="0 0 800 400" role="img" aria-label="${t("m11.river.aria")}"></svg></div></div>`;
          const svg = el.querySelector("svg");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m11.river.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const read = {};
          const draw = () => { svg.innerHTML = rideSVG(read); };
          const tap = g => {
            if (read[g]) { Sfx.click(); return; }
            read[g] = true; Sfx.ding(); draw();
            const n = Object.keys(read).length;
            if (n === 1) ctx.say(t("m11.river.first", { g }));
            else if (n === 2) ctx.say(t("m11.river.second", { g }));
            else { hint.textContent = "★"; ctx.unlock(); ctx.react("jump"); ctx.say([].concat(t("m11.river.third", { g }), t("m11.river.done"))); }
          };
          svg.addEventListener("click", e => { const g = e.target.closest(".gate"); if (g) tap(g.dataset.g); });
          svg.addEventListener("keydown", e => {
            const g = e.target.closest(".gate");
            if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tap(g.dataset.g); }
          });
          draw();
        }
      },

      /* Pulpo nearly clips the ammeter straight across the battery. STOP her (or don't, it's only the screen), then see the safe way. */
      nearmiss: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          el.innerHTML = `<div class="nearmiss"><div class="sim"><svg></svg></div>
            <div class="choice" data-step="choose">
              <button class="btn stop" type="button" data-act="stop">${t("m11.oops.stop")}</button>
              <button class="btn ghost" type="button" data-act="go">${t("m11.oops.go")}</button></div>
            <div class="choice" data-step="safe" hidden><button class="btn" type="button" data-act="safe">${t("m11.oops.safeBtn")}</button></div>
            <p class="rule" hidden>${t("m11.oops.rule")}</p></div>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m11.oops.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const board = new CircuitBoard(el.querySelector("svg"), {
            editable: false, width: 800, height: 330, nominal: 3,
            parts: [{ id: "B", type: "battery", x: 40, y: 200, cells: 2 }, { id: "A", type: "ameter", x: 300, y: 20 },
                    { id: "L", type: "bulb", x: 580, y: 200 }]
          });
          const step = name => el.querySelectorAll("[data-step]").forEach(d => { d.hidden = d.dataset.step !== name; });
          el.addEventListener("click", e => {
            const b = e.target.closest("[data-act]"); if (!b) return;
            const act = b.dataset.act;
            if (act === "go") {
              board.load({ wires: [["B.p", "A.a", true], ["A.b", "B.n", true]] });   // the short circuit: ammeter straight across the battery
              el.querySelector(".reading").textContent = "⚠️";   // the solver's number during a short isn't a real reading
              ctx.react("shock");
              step("safe"); el.querySelector(".rule").hidden = false;
              ctx.say([].concat(t("m11.oops.zapped"), t("m11.oops.why")));
            } else if (act === "stop") {
              Sfx.ding(); ctx.react("jump");
              step("safe"); el.querySelector(".rule").hidden = false;
              ctx.say([].concat(t("m11.oops.saved"), t("m11.oops.why")));
            } else if (act === "safe") {
              Sfx.snap();
              board.load({ wires: [["B.p", "A.a", true], ["A.b", "L.a", true], ["L.b", "B.n", true]] });
              step(""); hint.textContent = "★"; ctx.unlock();
              ctx.say("m11.oops.safe");
            }
          });
        }
      }
    }
  });
})();
