/* Mission 9 · Lemon Power — a battery is chemistry. Texts: i18n/<lang>/m09.js */
(function () {
  const CELL = 0.9;      // volts from one zinc–copper lemon
  const LED_MIN = 1.8;   // volts a red LED needs

  /* the Battery Bank: a building with a lemon tree; lit = glowing windows */
  const bank = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="bank${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m09.art.lit" : "m09.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      <path d="M0 256 Q100 238 200 250 T400 246 V300 H0Z" fill="#c9a86a"/>
      <rect x="140" y="120" width="170" height="134" rx="6" fill="#5b6470"/>
      <path d="M130 124 L225 70 L320 124Z" fill="#7a8592"/>
      <rect x="205" y="92" width="40" height="22" rx="4" fill="#2d3540"/><rect x="206" y="96" width="18" height="14" rx="2" fill="#f6b90b"/>
      ${[0, 1, 2].map(i => `<rect class="win" x="${158 + i * 52}" y="140" width="32" height="40" rx="4"/>`).join("")}
      <rect x="208" y="200" width="34" height="54" rx="4" fill="#2d3540"/>
      <path d="M70 256 V170" stroke="#7a4a1c" stroke-width="10"/>
      <circle cx="70" cy="150" r="38" fill="#3f9d5a"/><circle cx="46" cy="132" r="22" fill="#4cb36a"/><circle cx="96" cy="138" r="24" fill="#4cb36a"/>
      ${[[52, 150], [84, 128], [92, 162], [60, 122]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#ffe14d" stroke="#e0b800" stroke-width="2"/>`).join("")}
      ${lit ? `<g class="bolts"><path d="M330 90 l-12 22 h10 l-8 20 l20 -26 h-10 l8 -16z" fill="#ffe46b"/><path d="M110 80 l-10 18 h8 l-6 16 l16 -21 h-8 l6 -13z" fill="#ffe46b"/></g>`
             : `<text x="225" y="200" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#ffd166">0 %</text>`}
      <path d="M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;

  /* one lemon cell for the lab, facing right (+ copper on the right) or left */
  const lemon = (i, dir) => {
    const x = 20 + i * 150;
    const cu = dir > 0 ? x + 92 : x + 38, zn = dir > 0 ? x + 38 : x + 92;
    return `<g class="lemon" data-i="${i}" role="button" tabindex="0" aria-label="${Quest.t("m09.lab.flipLemon")}">
      <ellipse cx="${x + 65}" cy="150" rx="62" ry="46" fill="#ffe14d" stroke="#e0b800" stroke-width="4"/>
      <ellipse cx="${x + 45}" cy="132" rx="16" ry="8" fill="#fff6a8" opacity=".8"/>
      <rect x="${cu - 7}" y="84" width="14" height="66" rx="3" fill="#d9822b" stroke="#a35a18" stroke-width="2"/>
      <rect x="${zn - 7}" y="84" width="14" height="66" rx="3" fill="#a8b3bd" stroke="#6d7781" stroke-width="2"/>
      <text x="${cu}" y="78" text-anchor="middle" font-size="22" fill="#e23b3b">+</text><text x="${zn}" y="78" text-anchor="middle" font-size="24" fill="#cfd8e0">−</text>
      ${dir < 0 ? `<text x="${x + 65}" y="172" text-anchor="middle" font-size="26">↩️</text>` : ""}
    </g>`;
  };

  Quest.mission({
    id: "m09", n: 9,
    uses: ["art"],
    css: `
      .bank .win { fill: #2d3540; transition: fill .8s; }
      .bank.lit .win { fill: #ffe46b; filter: drop-shadow(0 0 8px #ffe46b); }
      .bank .bolts { animation: zap 1.2s ease-in-out infinite alternate; }
      @keyframes zap { to { opacity: .4; } }
      .lemonlab svg { width: 100%; height: auto; display: block; }
      .lemonlab .lemon { cursor: pointer; }
      .lemonlab .lemon:hover ellipse:first-child { filter: brightness(1.06); }
      .lemonlab .labtools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 10px; }
      .lemonlab .labtools strong { color: var(--on-bg-soft); }
      .lemonlab .labtools .ghost.on { background: var(--glow); color: var(--bg-deep); }
      .lemonlab .goalbar { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; }
      .lemonlab .goalbar span { background: rgba(255,255,255,.12); border-radius: 999px; padding: 5px 12px; font-weight: 800; }
      .lemonlab .goalbar span.ok { background: var(--good); color: var(--bg-deep); }
      .lemonlab .needle { transition: transform .8s cubic-bezier(.3,1.4,.5,1); transform-origin: 400px 330px; }
      .lemonlab .ledglow { transition: opacity .5s; }`,
    art: { bank },
    badge: {
      color: "#e0b800", scene: "bank",
      art: `<ellipse cx="120" cy="120" rx="46" ry="34" fill="#ffe14d" stroke="#fff" stroke-width="3"/>
        <rect x="98" y="72" width="10" height="44" rx="2" fill="#d9822b"/><rect x="132" y="72" width="10" height="44" rx="2" fill="#a8b3bd"/>
        <path d="M120 60 l-10 18 h8 l-6 16 l16 -21 h-8 l6 -13z" fill="#ffe46b" stroke="#fff" stroke-width="2"/>`
    },
    scenes: [
      { type: "story", art: "bank" },
      { type: "cards", key: "m09.inside", items: [{ id: "zinc", art: "pic.zinc" }, { id: "copper", art: "pic.copper" }, { id: "juice", art: "pic.lemon" }], next: "btn.letsBuild" },
      { type: "widget", id: "lab", widget: "lemonlab" },
      { type: "build" },
      { type: "mystery", opts: [["works", "🥔"], ["nothing", "🚫"], ["explode", "💥"]], correct: "works" },
      { type: "draw", stamps: ["pic.lemon", "pic.copper", "pic.zinc", "pic.led", "pic.arrow"] },
      { type: "badge" }
    ],

    widgets: {
      /* lemons in a row, each can be turned around; connect a voltmeter, an LED or a bulb */
      lemonlab: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const cells = [1];
          let load = "meter", stage = 0, last = "";  // stage: 0 measure, 1 LED, 2 bulb, 3 done
          const GOALS = ["measure", "led", "bulb"];
          el.innerHTML = `<div class="lemonlab">
            <div class="goalbar">${GOALS.map(g => `<span data-g="${g}">${t("m09.lab.goals." + g)}</span>`).join("")}</div>
            <div class="panel"><svg viewBox="0 0 800 420" role="img"></svg></div>
            <div class="labtools">
              <button class="btn small" type="button" data-act="add">${t("m09.lab.add")}</button>
              <button class="btn small ghost" type="button" data-act="remove">${t("m09.lab.remove")}</button>
              <strong>${t("m09.lab.connect")}</strong>
              ${["meter", "led", "bulb"].map(k => `<button class="btn small ghost${k === load ? " on" : ""}" type="button" data-load="${k}">${t("m09.lab." + k)}</button>`).join("")}
            </div>
            <p class="sim-help">${t("m09.lab.flipLemon")}</p></div>`;
          const svg = el.querySelector("svg");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m09.lab.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const say = key => { if (key === last) return; last = key; ctx.say(key); };

          const volts = () => Math.max(0, cells.reduce((a, d) => a + d, 0) * CELL);
          function draw() {
            const v = volts(), n = cells.length;
            const ledOn = load === "led" && v >= LED_MIN;
            const right = 20 + (n - 1) * 150 + (cells[n - 1] > 0 ? 92 : 38), left = 20 + (cells[0] > 0 ? 38 : 92);
            // wires between neighbours: copper of one to zinc of the next (whatever way each lemon faces)
            const links = cells.slice(0, -1).map((d, i) => {
              const a = 20 + i * 150 + (d > 0 ? 92 : 38), b = 20 + (i + 1) * 150 + (cells[i + 1] > 0 ? 38 : 92);
              return `<path d="M${a} 84 C${a} 40 ${b} 40 ${b} 84" stroke="#e23b3b" stroke-width="6" fill="none"/>`;
            }).join("");
            let device = "";
            if (load === "meter") {
              const ang = -60 + Math.min(4, v) / 4 * 120;
              device = `<rect x="300" y="250" width="200" height="150" rx="16" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="4"/>
                <path d="M320 330 A80 80 0 0 1 480 330" fill="none" stroke="#1d2b3a" stroke-width="4"/>
                ${[0, 1, 2, 3, 4].map(k => { const a = (-60 + k * 30) * Math.PI / 180; return `<text x="${400 + Math.sin(a) * 96}" y="${334 - Math.cos(a) * 96}" text-anchor="middle" font-size="16" fill="#5b6b7c">${k}</text>`; }).join("")}
                <g class="needle" style="transform: rotate(${ang}deg)"><path d="M400 330 V262" stroke="#e23b3b" stroke-width="5" stroke-linecap="round"/></g>
                <circle cx="400" cy="330" r="8" fill="#1d2b3a"/>
                <text x="400" y="386" text-anchor="middle" font-size="22" font-weight="800" fill="#1d2b3a">${t("m09.lab.volts", { v: v.toLocaleString(Quest.i18n.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) })}</text>`;
            } else if (load === "led") {
              device = `<circle class="ledglow" cx="400" cy="300" r="70" fill="#ff6b5e" opacity="${ledOn ? (v >= 2.6 ? .6 : .3) : 0}" style="filter:blur(14px)"/>
                <path d="M370 340 V290 a30 30 0 0 1 60 0 V340 Z" fill="${ledOn ? "#ff6b5e" : "#ffb3a8"}" stroke="#c0392b" stroke-width="3"/>
                <rect x="364" y="336" width="72" height="10" rx="3" fill="#ffb3a8"/>`;
            } else {
              device = `<circle cx="400" cy="296" r="44" fill="#e9eff4" stroke="#b7c2cc" stroke-width="3"/>
                <path d="M384 316 q8 -30 16 -10 q8 -30 16 10" fill="none" stroke="#7a6a50" stroke-width="3"/><rect x="380" y="338" width="40" height="28" rx="4" fill="#c3cbd3"/>`;
            }
            svg.innerHTML = `<g font-family="Baloo 2, sans-serif" font-weight="800">${cells.map((d, i) => lemon(i, d)).join("")}${links}
              <path d="M${right} 84 C${right} 30 ${Math.max(right, 700)} 30 760 120 S 520 380 ${load === "meter" ? 480 : 430} 340" stroke="#e23b3b" stroke-width="6" fill="none"/>
              <path d="M${left} 84 C${left} 30 10 60 20 240 S 260 380 ${load === "meter" ? 320 : 370} 340" stroke="#2b2f36" stroke-width="6" fill="none"/>
              ${device}</g>`;
            el.querySelectorAll("[data-g]").forEach((s, i) => s.classList.toggle("ok", i < stage));
          }
          function check() {
            const v = volts(), back = cells.some(d => d < 0);
            if (stage === 0 && load === "meter") {
              if (cells.length === 1 && !back) { stage = 1; Sfx.ding(); last = ""; ctx.say([t("m09.lab.one"), t("m09.lab.ledGoal")]); }
              else if (back) say("m09.lab.backwards");
            } else if (stage === 1 && load === "led") {
              if (v >= LED_MIN) { stage = 2; Sfx.ding(); ctx.react("jump"); last = ""; ctx.say([t("m09.lab.ledOn"), t("m09.lab.bulbGoal")]); }
              else say(back ? "m09.lab.backwards" : "m09.lab.tooWeak");
            } else if (stage === 2 && load === "bulb") {
              stage = 3; last = ""; hint.textContent = "★"; ctx.unlock();
              ctx.say(t("m09.lab.bulbOff").concat(t("m09.lab.done")));
            } else if (back) say("m09.lab.backwards");
            draw();
          }
          el.addEventListener("click", e => {
            const b = e.target.closest("[data-act], [data-load], .lemon");
            if (!b) return;
            if (b.dataset.act === "add" && cells.length < 4) { cells.push(1); Sfx.pop(); }
            else if (b.dataset.act === "remove" && cells.length > 1) { cells.pop(); Sfx.pop(); }
            else if (b.dataset.load) {
              load = b.dataset.load; Sfx.snap();
              el.querySelectorAll("[data-load]").forEach(x => x.classList.toggle("on", x === b));
            } else if (b.classList.contains("lemon")) { cells[+b.dataset.i] *= -1; Sfx.click(); }
            else return;
            check();
          });
          el.addEventListener("keydown", e => {
            const l = e.target.closest(".lemon");
            if (l && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); cells[+l.dataset.i] *= -1; check(); }
          });
          draw();
        }
      }
    }
  });
})();
