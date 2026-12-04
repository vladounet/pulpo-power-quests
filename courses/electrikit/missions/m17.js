/* Mission 17 · Ding-Dong Doorbell — how an electric bell works. Texts: i18n/<lang>/m17.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const ding = (vol = .09) => Quest.Sfx.tone(1568, .22, "sine", vol);

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "m17.bell": `<path d="M40 70 Q40 20 70 18 Q100 20 100 70 Z" fill="#f6b90b" stroke="#b88a00" stroke-width="3"/><rect x="66" y="8" width="8" height="12" fill="#b88a00"/>
      <path d="M30 80 H110" stroke="#b88a00" stroke-width="6" stroke-linecap="round"/><path d="M20 30 q-8 14 0 28 M120 30 q8 14 0 28" stroke="#e0a400" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    "m17.button": `<rect x="30" y="56" width="80" height="34" rx="8" fill="#5b6470"/><rect x="50" y="34" width="40" height="26" rx="10" fill="#e23b3b" stroke="#a31d1d" stroke-width="3"/>
      <path d="M70 6 v18 M62 16 l8 8 l8 -8" stroke="#1d2b3a" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    "m17.magnet": `<rect x="20" y="44" width="100" height="22" rx="4" fill="#9aa3ad"/>${[34, 46, 58, 70, 82, 94, 106].map(x => `<ellipse cx="${x}" cy="55" rx="5" ry="18" fill="none" stroke="#d9822b" stroke-width="4"/>`).join("")}`,
    "m17.spring": `<path d="M10 55 H26 l6 -18 l12 36 l12 -36 l12 36 l12 -36 l12 36 l12 -36 l6 18 H130" fill="none" stroke="#6d7781" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`,
    "m17.hammer": `<path d="M100 100 L52 34" stroke="#6d7781" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="26" r="16" fill="#2d3540"/>`
  });

  /* Professor Puffer's house: a door with a bell above it; lit = the bell rings and the windows glow */
  const house = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="pufhouse${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m17.art.lit" : "m17.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 256 Q100 238 200 250 T400 246 V300 H0Z" fill="#c9a86a"/>
      <path d="M120 254 V130 Q200 60 280 130 V254Z" fill="#e58a6e" stroke="#b45c44" stroke-width="4"/>
      <circle class="win" cx="160" cy="150" r="16"/><circle class="win" cx="240" cy="150" r="16"/>
      <path d="M180 254 V200 a20 20 0 0 1 40 0 V254Z" fill="#7a4a1c" stroke="#4e2c0e" stroke-width="3"/><circle cx="212" cy="228" r="3" fill="#ffd23a"/>
      <rect x="228" y="212" width="12" height="12" rx="3" fill="#e23b3b" stroke="#fff" stroke-width="2"/>
      <g class="bellg"><path d="M186 120 Q186 94 200 92 Q214 94 214 120 Z" fill="#f6b90b" stroke="#b88a00" stroke-width="3"/><circle cx="200" cy="122" r="3" fill="#b88a00"/></g>
      ${lit ? `<path d="M172 96 q-8 12 0 24 M228 96 q8 12 0 24 M162 90 q-12 18 0 36 M238 90 q12 18 0 36" stroke="#ffe46b" stroke-width="4" fill="none" stroke-linecap="round"/>
               <text x="290" y="100" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22" fill="#ffe46b">DING!</text>`
             : `<text x="66" y="170" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#ffd166">${Quest.t("m17.art.knock")}</text>`}
      <g transform="translate(${lit ? 200 : 330} ${lit ? 178 : 220})"><g class="puffer">
        <circle r="${lit ? 22 : 18}" fill="#f2d16b" stroke="#c9a02e" stroke-width="3"/>
        ${lit ? `<path d="M-22 0 l-8 -4 M22 0 l8 -4 M0 -22 l0 -8 M-16 -16 l-6 -6 M16 -16 l6 -6" stroke="#c9a02e" stroke-width="3" stroke-linecap="round"/>` : ""}
        <circle cx="-6" cy="-4" r="3" fill="#111"/><circle cx="6" cy="-4" r="3" fill="#111"/><ellipse cx="0" cy="8" rx="4" ry="3" fill="#b45c44"/></g></g>
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;

  Quest.mission({
    id: "m17", n: 17,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .pufhouse .win { fill: #2d3540; transition: fill .8s; }
      .pufhouse.lit .win { fill: #ffe46b; filter: drop-shadow(0 0 8px #ffe46b); }
      .pufhouse.lit .bellg { animation: bellshake .15s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: 50% 0; }
      @keyframes bellshake { from { transform: rotate(-8deg); } to { transform: rotate(8deg); } }
      .pufhouse:not(.lit) .puffer { animation: bob 2s ease-in-out infinite alternate; }
      @keyframes bob { to { transform: translateY(-8px); } }
      .belllab svg { width: 100%; max-width: 620px; height: auto; display: block; margin: 0 auto; }
      .belllab .arm { transition: transform .35s cubic-bezier(.3,1.5,.5,1); transform-box: view-box; transform-origin: 330px 300px; }
      .belllab.pulled .arm { transform: rotate(-7deg); }
      .belllab.fast .arm { transition-duration: .06s; }
      .belllab .wire { stroke: #6d7781; transition: stroke .2s; }
      .belllab.live .wire { stroke: #ffd23a; stroke-dasharray: 10 8; animation: flow .5s linear infinite; }
      @keyframes flow { to { stroke-dashoffset: -18; } }
      .belllab .core { transition: fill .2s, filter .2s; }
      .belllab.magnet .core { fill: #ff8a3d; filter: drop-shadow(0 0 8px #ffb45e); }
      .belllab .pull { opacity: 0; transition: opacity .2s; }
      .belllab.magnet .pull { opacity: 1; }
      .belllab .gapmark { opacity: 0; transition: opacity .2s; }
      .belllab.pulled:not(.live) .gapmark { opacity: 1; }
      .belllab .dingtxt { opacity: 0; }
      .belllab.struck .dingtxt { opacity: 1; }
      .belllab .btncap { transition: transform .15s; }
      .belllab.pressed .btncap { transform: translateY(8px); }
      .belllab .tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 10px; }
      .belllab .steptag { font-weight: 800; color: var(--on-bg-soft); }`,
    art: { house },
    badge: {
      color: "#e26f4f", scene: "house",
      art: `<path d="M84 140 Q84 80 120 76 Q156 80 156 140 Z" fill="#f6b90b" stroke="#fff" stroke-width="3"/><rect x="114" y="64" width="12" height="14" fill="#fff"/>
        <path d="M74 152 H166" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="120" cy="160" r="8" fill="#2d3540" stroke="#fff" stroke-width="2"/>
        <path d="M64 92 q-10 18 0 36 M176 92 q10 18 0 36" stroke="#ffe46b" stroke-width="5" fill="none" stroke-linecap="round"/>`
    },
    scenes: [
      { type: "story", art: "house" },
      { type: "widget", id: "inside", widget: "belllab", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "circuit-quest", next: "btn.realKit", config: {
        help: ["sim.help", "m17.play.helpButton"],
        levels: [
          { name: "m17.play.l1name", intro: "m17.play.l1intro", hint: "m17.play.hint1", win: "m17.play.l1win", check: "ring",
            parts: [
              { id: "B", type: "battery", x: 40, y: 300, cells: 2 },
              { id: "S", type: "switch", x: 310, y: 60, labelKey: "m17.play.button" },
              { id: "Q", type: "bell", x: 580, y: 300 }
            ] },
          { name: "m17.play.l2name", intro: "m17.play.l2intro", hint: "m17.play.hint2", win: "m17.play.l2win", check: "twoDoors",
            parts: [
              { id: "B", type: "battery", x: 30, y: 330, cells: 2 },
              { id: "S1", type: "switch", x: 110, y: 70, labelKey: "m17.play.front" },
              { id: "S2", type: "switch", x: 400, y: 70, labelKey: "m17.play.back" },
              { id: "Q", type: "bell", x: 580, y: 330 }
            ] }
        ]
      } },
      { type: "build" },
      { type: "mystery", opts: [["rings", "🔔"], ["silent", "🤐"], ["backwards", "🔁"]], correct: "rings" },
      { type: "draw", stamps: ["m17.bell", "m17.hammer", "m17.magnet", "m17.spring", "m17.button", "pic.battery", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      /* the on-screen "button" is a switch that springs open again by itself, like a real bell button */
      ring(s, board, api) { spring(board); if (s.bells.Q > LIT()) { api.win(); return; } pressHint(board, api, ["S"]); },
      twoDoors(s, board, api) {
        spring(board);
        const rings = sw => board.solve({ switches: sw }).bells.Q > LIT();
        const front = rings({ S1: true, S2: false }), back = rings({ S1: false, S2: true }), none = rings({ S1: false, S2: false });
        if (none) { api.say("m17.play.always"); return; }
        if (s.bells.Q > LIT()) {
          if (front && back) api.win();
          else api.say(front ? "m17.play.onlyFront" : "m17.play.onlyBack");
          return;
        }
        if (front && back) api.say("m17.play.pressIt");
      }
    },

    widgets: {
      /* the bell, cut open: tap through the cycle one step at a time, then run it fast */
      belllab: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          el.innerHTML = `<div class="belllab"><div class="panel"><svg viewBox="0 0 520 360" role="img" aria-label="${t("m17.inside.aria")}">
              <g font-family="Baloo 2, sans-serif" font-weight="800">
              <rect x="20" y="330" width="480" height="14" rx="6" fill="#8a5a2b"/>
              <!-- wires: battery + → button → coil → arm (pivot) … screw → battery − -->
              <path class="wire" d="M140 300 H170 M230 300 H256 V256 H130 V190 H152 M280 204 V222 H306 V302 H324 M408 190 H446 V14 H40 V300 H60" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="60" y="280" width="80" height="40" rx="8" fill="#2d3540"/><rect x="60" y="280" width="36" height="40" rx="8" fill="#f6b90b"/>
              <rect x="140" y="292" width="6" height="16" rx="2" fill="#9aa3ad"/><text x="52" y="276" font-size="22" fill="#1d2b3a">−</text><text x="140" y="276" font-size="22" fill="#e23b3b">+</text>
              <g class="btn-part"><rect x="166" y="300" width="68" height="22" rx="6" fill="#5b6470"/><g class="btncap"><rect x="182" y="280" width="36" height="20" rx="8" fill="#e23b3b"/></g>
                <text x="200" y="352" text-anchor="middle" font-size="14" fill="#1d2b3a">${t("m17.inside.button")}</text></g>
              <!-- the electromagnet -->
              <rect class="core" x="150" y="176" width="132" height="28" rx="5" fill="#9aa3ad"/>
              ${[170, 184, 198, 212, 226, 240, 254].map(x => `<ellipse cx="${x}" cy="190" rx="6" ry="22" fill="none" stroke="#d9822b" stroke-width="5"/>`).join("")}
              <text x="216" y="240" text-anchor="middle" font-size="15" fill="#1d2b3a">${t("m17.inside.magnet")}</text>
              <path class="pull" d="M316 174 l-14 16 l14 16" fill="none" stroke="#ffb45e" stroke-width="5" stroke-linecap="round"/>
              <!-- the gong -->
              <path d="M220 104 Q220 40 266 36 Q312 40 312 104 Z" fill="#f6b90b" stroke="#b88a00" stroke-width="4"/><rect x="260" y="24" width="12" height="14" fill="#b88a00"/>
              <text class="dingtxt" x="160" y="70" font-size="30" fill="#ffe46b">DING!</text>
              <!-- the spring pulls the arm to the right -->
              <path d="M334 260 l8 -10 l8 20 l8 -20 l8 20 l8 -20 l8 20 l8 -10 H420 V300" fill="none" stroke="#c3cbd3" stroke-width="4" stroke-linejoin="round"/>
              <text x="430" y="290" font-size="14" fill="#1d2b3a">${t("m17.inside.spring")}</text>
              <!-- the contact screw -->
              <rect x="336" y="182" width="68" height="16" rx="4" fill="#c3cbd3" stroke="#6d7781" stroke-width="2"/><rect x="398" y="174" width="12" height="32" rx="3" fill="#6d7781"/>
              <text x="404" y="166" text-anchor="middle" font-size="14" fill="#1d2b3a">${t("m17.inside.screw")}</text>
              <text class="gapmark" x="350" y="230" font-size="24" fill="#ff6b5e">✂</text>
              <!-- the iron arm with its hammer; pivot at the bottom -->
              <g class="arm"><rect x="326" y="104" width="10" height="196" rx="4" fill="#5b6470"/><circle cx="322" cy="92" r="16" fill="#2d3540"/></g>
              <circle cx="330" cy="302" r="8" fill="#23262b"/>
              <text x="296" y="140" text-anchor="end" font-size="14" fill="#1d2b3a">${t("m17.inside.arm")}</text>
              </g></svg></div>
            <div class="tools"><span class="steptag"></span>
              <button class="btn small" type="button" data-act="step">${t("m17.inside.press")}</button>
              <button class="btn small ghost" type="button" data-act="fast" disabled>${t("m17.inside.fast")}</button></div></div>`;
          const lab = el.querySelector(".belllab"), stepBtn = el.querySelector('[data-act="step"]'), fastBtn = el.querySelector('[data-act="fast"]');
          const tag = el.querySelector(".steptag");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m17.inside.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          /* the look of each step: [pressed, live, magnet, pulled, struck] */
          const LOOK = [[0, 0, 0, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0], [1, 1, 1, 0, 0]];
          const CLS = ["pressed", "live", "magnet", "pulled", "struck"];
          let step = 0, seenAll = false, timer = null, ran = false;
          const show = i => LOOK[i].forEach((on, k) => lab.classList.toggle(CLS[k], !!on));
          function advance() {
            step = step === 0 ? 1 : step === 4 ? 2 : step + 1;
            show(step);
            if (step === 2) ding();
            if (step === 1 || step === 4) Sfx.click();
            tag.textContent = t("m17.inside.stepOf", { n: step, m: 4 });
            stepBtn.textContent = t("m17.inside.next");
            ctx.say(`m17.inside.s${step}`);
            if (step === 4 && !seenAll) { seenAll = true; fastBtn.disabled = false; hint.textContent = t("m17.inside.progress2"); }
          }
          function runFast() {
            if (timer) return;
            stepBtn.disabled = fastBtn.disabled = true;
            lab.classList.add("fast");
            let k = 0;
            timer = setInterval(() => {
              const ph = [2, 3, 4][k % 3]; show(ph);
              if (ph === 2) ding(.05);
              if (++k > 48) {
                clearInterval(timer); timer = null;
                lab.classList.remove("fast"); show(0); step = 0;
                stepBtn.disabled = fastBtn.disabled = false; stepBtn.textContent = t("m17.inside.press"); tag.textContent = "";
                if (!ran) { ran = true; hint.textContent = "★"; ctx.unlock(); ctx.react("jump"); ctx.say("m17.inside.done"); }
              }
            }, 70);
            ctx.say("m17.inside.running");
          }
          stepBtn.onclick = advance;
          fastBtn.onclick = runFast;
          return { enter() { ctx.say("m17.inside.intro"); }, leave() { if (timer) { clearInterval(timer); timer = null; } } };
        }
      }
    }
  });

  /* a bell button springs back up when you let go */
  function spring(board) {
    Object.keys(board.switches).forEach(id => {
      if (!board.switches[id] || board._springing) return;
      board._springing = true;
      setTimeout(() => {
        board._springing = false;
        if (board.svg.isConnected && board.switches[id]) { board.switches[id] = false; board.update("switch"); }
      }, 1400);
    });
  }
  function pressHint(board, api, ids) {
    const all = {}; ids.forEach(i => all[i] = true);
    if (ids.every(i => !board.switches[i]) && board.solve({ switches: all }).bells.Q > LIT()) api.say("m17.play.pressIt");
  }
})();
