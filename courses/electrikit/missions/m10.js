/* Mission 10 · Pulpo's Push-o-Meter — voltage and the voltmeter. Texts: i18n/<lang>/m10.js
   Introduces the water-slide picture (Zone 3): voltage = how high the slide is (the push). */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const num = (v, d = 1) => v.toLocaleString(Quest.i18n.lang, { minimumFractionDigits: d, maximumFractionDigits: d });

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "m10.vmeter": `<rect x="14" y="10" width="112" height="90" rx="12" fill="#8fdc6a" stroke="#4f9a32" stroke-width="3"/>
      <rect x="26" y="18" width="88" height="52" rx="8" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="2"/>
      <path d="M40 62 A30 30 0 0 1 100 62" fill="none" stroke="#1d2b3a" stroke-width="2.5"/><path d="M70 62 L88 38" stroke="#e23b3b" stroke-width="3" stroke-linecap="round"/>
      <text x="70" y="50" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="14" fill="#9cc1d8">V</text>
      <circle cx="38" cy="86" r="8" fill="#e23b3b"/><circle cx="102" cy="86" r="8" fill="#23262b"/>`,
    "m10.symV": `<path d="M10 55 H42 M98 55 H130" stroke="#1d2b3a" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="70" cy="55" r="28" stroke="#1d2b3a" stroke-width="4" fill="none"/>
      <text x="70" y="66" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#1d2b3a">V</text>`,
    "m10.slide": `<rect x="14" y="20" width="16" height="84" fill="#9aa3ad"/><path d="M14 40 h16 M14 60 h16 M14 80 h16" stroke="#6d7781" stroke-width="3"/>
      <path d="M30 22 C70 22 80 98 130 98" fill="none" stroke="#ff7a59" stroke-width="10" stroke-linecap="round"/><path d="M30 22 C70 22 80 98 130 98" fill="none" stroke="#7cc8ff" stroke-width="3"/>
      <circle cx="58" cy="34" r="7" fill="#ffd166"/>`,
    "m10.bars": `<path d="M14 100 H130 M14 100 V10" stroke="#1d2b3a" stroke-width="4" stroke-linecap="round"/>
      <rect x="26" y="74" width="24" height="26" fill="#3fa9f5"/><rect x="60" y="48" width="24" height="52" fill="#3fa9f5"/><rect x="94" y="22" width="24" height="78" fill="#3fa9f5"/>`
  });

  /* the Splash Tower: a water-slide tower with a push-gauge on top; lit = lamps, flowing water, kids */
  const tower = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="tower${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m10.art.lit" : "m10.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 262 Q100 244 200 254 T400 250 V300 H0Z" fill="#c9a86a"/>
      <ellipse cx="330" cy="262" rx="58" ry="13" fill="${lit ? "#3fa9f5" : "#24456b"}"/>
      <rect x="70" y="96" width="52" height="166" fill="#5b6470"/>
      ${[120, 160, 200, 240].map(y => `<path d="M70 ${y} H122" stroke="#7a8592" stroke-width="4"/>`).join("")}
      ${[130, 180, 226].map(y => `<circle class="lamp" cx="96" cy="${y - 12}" r="7"/>`).join("")}
      <rect x="60" y="88" width="72" height="12" rx="4" fill="#7a8592"/>
      <path d="M122 96 C220 96 236 250 330 254" fill="none" stroke="#ff7a59" stroke-width="18" stroke-linecap="round"/>
      <path class="water" d="M122 96 C220 96 236 250 330 254" fill="none" stroke="${lit ? "#7cc8ff" : "#3b4758"}" stroke-width="7" stroke-linecap="round"/>
      <g transform="translate(96 50)"><circle r="34" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="4"/>
        <path d="M-24 8 A26 26 0 0 1 24 8" fill="none" stroke="#1d2b3a" stroke-width="3"/>
        <path class="gauge" d="M0 8 L${lit ? "18 -12" : "-22 2"}" stroke="#e23b3b" stroke-width="4" stroke-linecap="round"/><circle cy="8" r="4" fill="#1d2b3a"/>
        <text y="26" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="12" fill="#1d2b3a">V</text></g>
      ${lit ? `<g class="kids"><circle cx="186" cy="128" r="9" fill="#ffd166"/><circle cx="252" cy="214" r="9" fill="#ff9ad5"/><circle cx="312" cy="250" r="9" fill="#7cc8ff"/></g>` : ""}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M372 300 Q380 250 366 220 Q358 256 362 300Z" fill="#2f8f5b"/>
    </svg>`;

  /* the slide explainer: n batteries = a slide n storeys high, a bulb and the voltmeter */
  function slideSVG(n) {
    const t = Quest.t, top = 372 - 95 * n, path = `M118 ${top} C210 ${top} 250 362 404 362`;
    const kids = Array.from({ length: 2 * n }, (_, i) => {
      const dur = (3 - .6 * n).toFixed(2), c = ["#ffd166", "#ff9ad5", "#7cc8ff", "#5fe08d", "#ff7a59", "#c77dff"][i % 6];
      return `<circle r="11" fill="${c}" stroke="#fff" stroke-width="2"><animateMotion dur="${dur}s" begin="-${(i * dur / (2 * n)).toFixed(2)}s" repeatCount="indefinite" path="${path}"/></circle>`;
    }).join("");
    const glow = [0, .25, .6, .95][n], v = 1.5 * n;
    const ang = Math.min(64, -60 + 120 * v / 4.5);
    return `<g font-family="Baloo 2, sans-serif" font-weight="800">
      <path d="M0 372 H430" stroke="#c9a86a" stroke-width="14"/>
      <ellipse cx="404" cy="368" rx="40" ry="10" fill="#3fa9f5"/>
      <rect x="70" y="${top}" width="48" height="${372 - top}" fill="#5b6470"/>
      ${Array.from({ length: n * 3 }, (_, i) => `<path d="M70 ${372 - (i + 1) * 31.7} H118" stroke="#7a8592" stroke-width="4"/>`).join("")}
      <rect x="62" y="${top - 10}" width="64" height="12" rx="4" fill="#7a8592"/>
      <path d="${path}" fill="none" stroke="#ff7a59" stroke-width="20" stroke-linecap="round"/>
      <path d="${path}" fill="none" stroke="#7cc8ff" stroke-width="7" stroke-linecap="round"/>
      ${kids}
      <path d="M34 368 V${top + 6}" stroke="#ffe46b" stroke-width="5"/><path d="M34 ${top - 4} l-10 16 h20z M34 380 l-10 -16 h20z" fill="#ffe46b"/>
      <text x="30" y="${(372 + top) / 2}" font-size="20" fill="#ffe46b" text-anchor="middle" transform="rotate(-90 30 ${(372 + top) / 2})">${t("m10.slide.push")}</text>
      ${Array.from({ length: n }, (_, i) => `<g transform="translate(470 ${300 - i * 56})"><rect width="110" height="44" rx="9" fill="#2d3540"/><rect width="50" height="44" rx="9" fill="#f6b90b"/><rect x="110" y="13" width="8" height="18" rx="2" fill="#c3cbd3"/></g>`).join("")}
      <text x="525" y="374" font-size="20" fill="#ffe46b" text-anchor="middle">${t("m10.slide.count", { n })}</text>
      <circle cx="700" cy="120" r="${60 + 50 * glow}" fill="#ffe46b" opacity="${glow * .55}" style="filter:blur(10px)"/>
      <circle cx="700" cy="120" r="40" fill="${glow > .3 ? "#fff3a0" : "#f5ebbc"}" stroke="#d99a00" stroke-width="3"/>
      <rect x="682" y="158" width="36" height="26" rx="4" fill="#c3cbd3"/>
      <rect x="610" y="240" width="180" height="130" rx="14" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="4"/>
      <path d="M640 320 A60 60 0 0 1 760 320" fill="none" stroke="#1d2b3a" stroke-width="3"/>
      <g transform="translate(700 320) rotate(${ang})"><path d="M0 0 V-54" stroke="#e23b3b" stroke-width="4" stroke-linecap="round"/></g><circle cx="700" cy="320" r="6" fill="#1d2b3a"/>
      <text x="700" y="356" font-size="24" fill="#1d2b3a" text-anchor="middle">${num(v)} V</text>
    </g>`;
  }

  /* one level of the play: a battery with `cells`, optionally a bulb, and the voltmeter */
  const parts = (cells, bulb) => [
    { id: "B", type: "battery", x: 40, y: 300, cells },
    { id: "V", type: "vmeter", x: 300, y: 50 },
    ...(bulb ? [{ id: "L", type: "bulb", x: 580, y: 250 }] : [])
  ];

  /* light the bulb and measure it: shared by levels 2 and 3 */
  function lightAndMeasure(cells, s, board, api) {
    const v = s.meters.V, lit = s.bulbs.L > LIT();
    if (lit && v >= 1.5 * cells - .05) { api.win(); return; }
    if (v < -.05) { api.say("m10.play.backwards"); return; }
    const bat = new Set([s.find("B.p"), s.find("B.n")]);
    const inLoop = ["V.a", "V.b"].some(x => !bat.has(s.find(x)) && (s.find(x) === s.find("L.a") || s.find(x) === s.find("L.b")));
    if (!lit && inLoop && Math.abs(v) > .5) api.say("m10.play.inLoop");
    else if (lit && Math.abs(v) < .05) api.say("m10.play.addMeter");
  }

  Quest.mission({
    id: "m10", n: 10,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .tower .lamp { fill: #3b4758; transition: fill .8s; }
      .tower.lit .lamp { fill: #ffe46b; filter: drop-shadow(0 0 6px #ffe46b); }
      .tower.lit .water { stroke-dasharray: 14 10; animation: m10flow .5s linear infinite; }
      @keyframes m10flow { to { stroke-dashoffset: -24; } }
      .tower.lit .kids { animation: m10bob 1s ease-in-out infinite alternate; }
      @keyframes m10bob { to { transform: translateY(-4px); } }
      .slidelab svg { width: 100%; height: auto; display: block; }
      .slidelab .labtools { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 10px; }`,
    art: { tower },
    badge: {
      color: "#3f7fd9", scene: "tower",
      art: `<rect x="74" y="74" width="92" height="76" rx="12" fill="#f3f9fd" stroke="#fff" stroke-width="3"/>
        <path d="M90 136 A30 30 0 0 1 150 136" fill="none" stroke="#1d2b3a" stroke-width="4"/>
        <path d="M120 136 L142 108" stroke="#e23b3b" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="136" r="5" fill="#1d2b3a"/>
        <text x="120" y="102" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="18" fill="#3f7fd9">V</text>`
    },
    scenes: [
      { type: "story", art: "tower" },
      { type: "widget", id: "slide", widget: "slide", next: "btn.gotIt" },
      { type: "cards", key: "m10.meet", items: [{ id: "knobs", art: "m10.vmeter" }, { id: "ranges" }, { id: "beside" }], next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", config: {
        nominal: 3, help: ["sim.help", "m10.play.help"],
        levels: [
          { name: "m10.play.l1name", intro: "m10.play.l1intro", hint: "m10.play.hint1", win: "m10.play.l1win", check: "one", parts: parts(1, false) },
          { name: "m10.play.l2name", intro: "m10.play.l2intro", hint: "m10.play.hint2", win: "m10.play.l2win", check: "two", parts: parts(2, true) },
          { name: "m10.play.l3name", intro: "m10.play.l3intro", hint: "m10.play.hint3", win: "m10.play.l3win", check: "three", parts: parts(3, true) }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["same", "🔋"], ["double", "🔋🔋"], ["zero", "🚫"]], correct: "same" },
      { type: "draw", stamps: ["m10.bars", "pic.battery", "pic.bulb", "pic.bulbOff", "m10.vmeter", "m10.slide", "m10.symV"] },
      { type: "badge" }
    ],

    hooks: {
      one(s, board, api) {
        const v = s.meters.V;
        if (v >= 1.45) api.win();
        else if (v < -.05) api.say("m10.play.backwards");
      },
      two: (s, board, api) => lightAndMeasure(2, s, board, api),
      three: (s, board, api) => lightAndMeasure(3, s, board, api)
    },

    widgets: {
      /* add batteries: the slide grows, the bulb brightens, the voltmeter climbs */
      slide: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          el.innerHTML = `<div class="slidelab"><div class="panel"><svg viewBox="0 0 800 400" role="img" aria-label="${t("m10.slide.aria")}"></svg></div>
            <div class="labtools"><button class="btn small" type="button" data-d="1">${t("m10.slide.add")}</button>
            <button class="btn small ghost" type="button" data-d="-1">${t("m10.slide.remove")}</button></div></div>`;
          const svg = el.querySelector("svg");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m10.slide.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          let n = 1, done = false;
          const seen = new Set([1]);
          const draw = () => { svg.innerHTML = slideSVG(n); };
          el.querySelector(".labtools").addEventListener("click", e => {
            const b = e.target.closest("[data-d]"); if (!b) return;
            const m = Math.max(1, Math.min(3, n + +b.dataset.d));
            if (m === n) { Sfx.click(); return; }
            n = m; seen.add(n); Sfx.pop(); draw();
            if (!done && seen.size === 3) {
              done = true; hint.textContent = "★"; ctx.unlock(); ctx.react("jump");
              ctx.say([].concat(t(`m10.slide.n${n}`), t("m10.slide.done")));
            } else ctx.say(`m10.slide.n${n}`);
          });
          draw();
        }
      }
    }
  });
})();
