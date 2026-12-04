/* Mission 18 · Spin Cycle — the DC motor; reverse the battery, reverse the spin. Texts: i18n/<lang>/m18.js */
(function () {
  const LIT = () => CircuitBoard.LIT;

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "m18.motor": `<rect x="30" y="34" width="72" height="50" rx="12" fill="#9aa3ad" stroke="#6d7781" stroke-width="3"/><rect x="102" y="54" width="28" height="10" rx="3" fill="#6d7781"/>
      <rect x="40" y="84" width="10" height="16" fill="#e23b3b"/><rect x="82" y="84" width="10" height="16" fill="#23262b"/>`,
    "m18.fan": `<g transform="translate(70 55)"><path d="M0 0 C-14 -44 14 -44 0 0 C44 -14 44 14 0 0 C14 44 -14 44 0 0 C-44 14 -44 -14 0 0Z" fill="#3fa9f5" stroke="#1f6fa8" stroke-width="3"/><circle r="7" fill="#1d2b3a"/></g>`,
    "m18.spin": `<path d="M106 55 A36 36 0 1 1 70 19" fill="none" stroke="#e23b3b" stroke-width="7" stroke-linecap="round"/><path d="M70 6 L88 19 L70 32Z" fill="#e23b3b"/>`,
    "m18.spinBack": `<path d="M34 55 A36 36 0 1 0 70 19" fill="none" stroke="#3f7fd9" stroke-width="7" stroke-linecap="round"/><path d="M70 6 L52 19 L70 32Z" fill="#3f7fd9"/>`,
    "m18.wind": `<path d="M10 40 H90 q20 0 20 -14 q0 -12 -12 -12 M10 60 H110 q20 0 20 14 q0 12 -12 12 M10 80 H70" fill="none" stroke="#7cc8ff" stroke-width="6" stroke-linecap="round"/>`
  });

  /* the Bubble Laundromat: washing machines; lit = drums spinning, bubbles rising */
  const laundry = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="laundry${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m18.art.lit" : "m18.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 256 Q100 238 200 250 T400 246 V300 H0Z" fill="#c9a86a"/>
      <rect x="60" y="80" width="280" height="172" rx="10" fill="#7fb7d6" stroke="#4f86a6" stroke-width="4"/>
      <rect x="60" y="80" width="280" height="30" rx="10" fill="#4f86a6"/>
      <text x="200" y="101" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="16" fill="#fff">${Quest.t("m18.art.sign")}</text>
      ${[0, 1].map(i => `<g transform="translate(${140 + i * 120} 180)"><rect x="-46" y="-56" width="92" height="116" rx="8" fill="#eef4f8" stroke="#9aa3ad" stroke-width="3"/>
        <circle r="32" fill="#2d3540"/><g class="drum"><circle r="26" fill="${lit ? "#7cc8ff" : "#3b4758"}"/>
        <path d="M-14 -8 h12 v16 h-12z" fill="#e23b3b"/><path d="M4 -12 h10 v14 h-10z" fill="#5fd38d"/><path d="M-6 8 h14 v8 h-14z" fill="#ffd23a"/></g></g>`).join("")}
      ${lit ? [[110, 70], [150, 50], [250, 60], [290, 40], [200, 30]].map(([x, y], i) => `<circle class="bub" style="--d:${i * .3}s" cx="${x}" cy="${y}" r="${6 + i % 3 * 3}" fill="none" stroke="#dff3ff" stroke-width="2"/>`).join("")
             : `<g transform="translate(336 262)"><path d="M-30 20 q10 -30 30 -24 q24 -6 30 24z" fill="#e26fa0"/><path d="M-20 -2 q4 -12 14 -8 M6 -8 q10 -6 14 6" stroke="#9b4a72" stroke-width="3" fill="none"/></g>
                <text x="250" y="284" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#ffd166">${Quest.t("m18.art.socks")}</text>`}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z" fill="#2f8f5b"/>
    </svg>`;

  Quest.mission({
    id: "m18", n: 18,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .laundry.lit .drum { animation: spin .6s linear infinite; }
      .laundry .bub { animation: rise 2.4s ease-in infinite; animation-delay: var(--d); }
      @keyframes rise { to { transform: translateY(-30px); opacity: 0; } }
      .motorlab svg { width: 100%; max-width: 620px; height: auto; display: block; margin: 0 auto; }
      .motorlab .rotor, .motorlab .blades { transform-box: fill-box; transform-origin: center; }
      .motorlab.fwd .rotor, .motorlab.fwd .blades { animation: spin .5s linear infinite; }
      .motorlab.back .rotor, .motorlab.back .blades { animation: spinback .5s linear infinite; }
      .motorlab .arrow { opacity: 0; transition: opacity .3s; }
      .motorlab.fwd .arrow.f, .motorlab.back .arrow.b { opacity: 1; }
      .motorlab .wire { stroke: #6d7781; }
      .motorlab.on .wire { stroke: #ffd23a; }
      .motorlab .batt { transition: transform .5s; transform-box: fill-box; transform-origin: center; }
      .motorlab.flipped .batt { transform: rotate(180deg); }
      .motorlab .tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 10px; }
      .motorlab .goalbar { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; }
      .motorlab .goalbar span { background: rgba(255,255,255,.12); border-radius: 999px; padding: 5px 12px; font-weight: 800; }
      .motorlab .goalbar span.ok { background: var(--good); color: var(--bg-deep); }`,
    art: { laundry },
    badge: {
      color: "#3fa9f5", scene: "laundry",
      art: `<g transform="translate(120 110)"><path d="M0 0 C-16 -54 16 -54 0 0 C54 -16 54 16 0 0 C16 54 -16 54 0 0 C-54 16 -54 -16 0 0Z" fill="#3fa9f5" stroke="#fff" stroke-width="3"/><circle r="8" fill="#fff"/></g>
        <path d="M170 110 A50 50 0 0 1 120 160" fill="none" stroke="#ffe46b" stroke-width="5" stroke-linecap="round"/><path d="M120 150 L104 160 L120 170Z" fill="#ffe46b"/>`
    },
    scenes: [
      { type: "story", art: "laundry" },
      { type: "widget", id: "inside", widget: "motorlab", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", next: "btn.realKit", config: {
        width: 800, height: 480,
        levels: [
          { name: "m18.play.l1name", intro: "m18.play.l1intro", hint: "m18.play.hint1", win: "m18.play.l1win", check: "spin",
            parts: [
              { id: "B", type: "battery", x: 40, y: 340, cells: 2 },
              { id: "M", type: "motor", x: 560, y: 340 }
            ] },
          { name: "m18.play.l2name", intro: "m18.play.l2intro", hint: "m18.play.hint2", win: "m18.play.l2win", check: "backwards",
            parts: [
              { id: "B", type: "battery", x: 40, y: 340, cells: 2 },
              { id: "M", type: "motor", x: 560, y: 340 }
            ],
            load: { wires: [["B.p", "M.a"], ["M.b", "B.n"]] } },
          { name: "m18.play.l3name", intro: "m18.play.l3intro", hint: "m18.play.hint3", win: "m18.play.l3win", check: "reverser",
            parts: [
              { id: "B", type: "battery", x: 270, y: 360, cells: 2 },
              { id: "T1", type: "switch2", x: 30, y: 120, labelKey: "m18.play.left" },
              { id: "T2", type: "switch2", x: 550, y: 120, flip: true, labelKey: "m18.play.right" },
              { id: "M", type: "motor", x: 310, y: 170 }
            ],
            load: { wires: [["B.p", "T1.a", true], ["B.p", "T2.a", true], ["B.n", "T1.b", true], ["B.n", "T2.b", true]], switches: { T1: true, T2: true } } }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["nothing", "😶"], ["glow", "📟"], ["boom", "💥"]], correct: "glow" },
      { type: "draw", stamps: ["m18.fan", "m18.motor", "m18.spin", "m18.spinBack", "m18.wind", "pic.battery"] },
      { type: "badge" }
    ],

    hooks: {
      spin(s, board, api) { if (Math.abs(s.motors.M) > LIT()) api.win(); },
      backwards(s, board, api) {
        if (s.motors.M < -LIT()) api.win();
        else if (s.motors.M > LIT()) api.say("m18.play.stillForward");
      },
      /* both directions, chosen with the two levers (no rewiring in between) */
      reverser(s, board, api) {
        const m = sw => board.solve({ switches: sw }).motors.M;
        const all = [[true, true], [true, false], [false, true], [false, false]].map(([a, b]) => m({ T1: a, T2: b }));
        const fwd = all.some(v => v > LIT()), back = all.some(v => v < -LIT());
        const seen = board._seen || (board._seen = {});
        if (s.motors.M > LIT()) seen.f = true;
        if (s.motors.M < -LIT()) seen.b = true;
        if (fwd && back) {
          if (seen.f && seen.b) api.win();
          else api.say(seen.f || seen.b ? "m18.play.nowOther" : "m18.play.flipIt");
        } else if (fwd || back) api.say("m18.play.oneWay");
      }
    },

    widgets: {
      /* a motor cut open: connect the battery, watch it spin, then turn the battery around */
      motorlab: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          el.innerHTML = `<div class="motorlab">
            <div class="goalbar"><span data-g="f">${t("m18.inside.goals.f")}</span><span data-g="b">${t("m18.inside.goals.b")}</span></div>
            <div class="panel"><svg viewBox="0 0 520 330" role="img" aria-label="${t("m18.inside.aria")}"><g font-family="Baloo 2, sans-serif" font-weight="800">
              <path class="wire" d="M150 290 H110 V210 H130 M250 290 H290 V210 H270" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="200" cy="130" r="104" fill="#5b6470" stroke="#3b4758" stroke-width="6"/>
              <path d="M110 80 A104 104 0 0 0 110 180 L130 170 A82 82 0 0 1 130 90Z" fill="#e23b3b"/><text x="112" y="138" font-size="22" fill="#fff">N</text>
              <path d="M290 80 A104 104 0 0 1 290 180 L270 170 A82 82 0 0 0 270 90Z" fill="#3f7fd9"/><text x="274" y="138" font-size="22" fill="#fff">S</text>
              <g class="rotor"><circle cx="200" cy="130" r="64" fill="none"/><rect x="146" y="116" width="108" height="28" rx="6" fill="#9aa3ad"/>
                ${[160, 172, 184, 216, 228, 240].map(x => `<ellipse cx="${x}" cy="130" rx="5" ry="20" fill="none" stroke="#d9822b" stroke-width="5"/>`).join("")}<circle cx="200" cy="130" r="9" fill="#1d2b3a"/></g>
              <text x="200" y="208" text-anchor="middle" font-size="14" fill="#fff">${t("m18.inside.coil")}</text>
              <g class="arrow f"><path d="M200 14 A116 116 0 0 1 300 60" fill="none" stroke="#ffe46b" stroke-width="5"/><path d="M306 48 L304 72 L284 62Z" fill="#ffe46b"/></g>
              <g class="arrow b"><path d="M200 14 A116 116 0 0 0 100 60" fill="none" stroke="#ffe46b" stroke-width="5"/><path d="M94 48 L96 72 L116 62Z" fill="#ffe46b"/></g>
              <g class="batt"><rect x="150" y="270" width="100" height="40" rx="8" fill="#2d3540"/><rect x="150" y="270" width="44" height="40" rx="8" fill="#f6b90b"/>
                <text x="168" y="298" text-anchor="middle" font-size="22" fill="#b52121">+</text><text x="232" y="298" text-anchor="middle" font-size="24" fill="#fff">−</text></g>
              <path d="M304 130 H360" stroke="#6d7781" stroke-width="8"/>
              <g transform="translate(420 130)"><g class="blades"><path d="M0 0 C-18 -70 18 -70 0 0 C70 -18 70 18 0 0 C18 70 -18 70 0 0 C-70 18 -70 -18 0 0Z" fill="#3fa9f5" stroke="#1f6fa8" stroke-width="3"/><circle r="9" fill="#1d2b3a"/></g></g>
              <text x="420" y="236" text-anchor="middle" font-size="14" fill="#1d2b3a">${t("m18.inside.fan")}</text>
            </g></svg></div>
            <div class="tools">
              <button class="btn small" type="button" data-act="connect">${t("m18.inside.connect")}</button>
              <button class="btn small ghost" type="button" data-act="flip">${t("m18.inside.flip")}</button></div></div>`;
          const lab = el.querySelector(".motorlab"), conBtn = el.querySelector('[data-act="connect"]');
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m18.inside.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          let on = false, flipped = false, solved = false;
          const seen = new Set();
          function draw(why) {
            const dir = !on ? null : flipped ? "b" : "f";
            lab.classList.toggle("on", on); lab.classList.toggle("flipped", flipped);
            lab.classList.toggle("fwd", dir === "f"); lab.classList.toggle("back", dir === "b");
            conBtn.textContent = t(on ? "m18.inside.disconnect" : "m18.inside.connect");
            if (dir) { seen.add(dir); el.querySelector(`[data-g="${dir}"]`).classList.add("ok"); }
            if (!dir) ctx.say(why === "flip" ? "m18.inside.flippedOff" : "m18.inside.off");
            else if (seen.size === 2 && !solved) {
              solved = true; hint.textContent = "★"; ctx.unlock(); ctx.react("jump"); Sfx.ding();
              ctx.say([`m18.inside.${dir === "f" ? "fwd" : "back"}`, "m18.inside.done"].flatMap(k => [].concat(t(k))));
            } else ctx.say(`m18.inside.${dir === "f" ? "fwd" : "back"}`);
          }
          el.querySelector('[data-act="connect"]').onclick = () => { on = !on; Sfx.snap(); draw("connect"); };
          el.querySelector('[data-act="flip"]').onclick = () => { flipped = !flipped; Sfx.pop(); draw("flip"); };
        }
      }
    }
  });
})();
