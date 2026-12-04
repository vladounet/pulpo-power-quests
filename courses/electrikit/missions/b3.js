/* Boss 3 · Brightness Race — bonus, ages 10+: Ohm's law as a pattern, found with real meters. Texts: i18n/<lang>/b3.js
   The boss board (widgets/boss.js) runs inside this mission's "race" widget, which adds a results table:
   the cadet writes down (push, flow) pairs, and two goals read that table. */
(function () {
  const INK = `stroke="#1d2b3a" stroke-width="4" stroke-linecap="round" fill="none"`;
  const R = { X: 1, Y: 2 };        // resistors in board units: the wide slide (10 Ω) and the narrow slide (20 Ω)
  const OHMS = 10;                 // volts per amp for r = 1 with nominal 3 (3 V per unit, 0.3 A per unit)
  const GOALS = [
    { key: "b3.brief.goals.0", check: "measure" },
    { key: "b3.brief.goals.1", check: "dimmer" },
    { key: "b3.brief.goals.2", check: "morePush" },
    { key: "b3.brief.goals.3", check: "narrower" },
    { key: "b3.brief.goals.4", check: "noShort" }
  ];

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "b3.vmeter": `<path d="M10 55 H40 M100 55 H130" ${INK}/><circle cx="70" cy="55" r="30" ${INK}/><text x="70" y="66" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#1d2b3a">V</text>`,
    "b3.ameter": `<path d="M10 55 H40 M100 55 H130" ${INK}/><circle cx="70" cy="55" r="30" ${INK}/><text x="70" y="66" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#1d2b3a">A</text>`,
    "b3.res": `<path d="M10 55 H36 M104 55 H130" ${INK}/><rect x="36" y="40" width="68" height="30" rx="2" ${INK}/>`,
    "b3.rheo": `<path d="M10 55 H36 M104 55 H130" ${INK}/><rect x="36" y="40" width="68" height="30" rx="2" ${INK}/><path d="M30 88 L106 22" ${INK}/><path d="M106 22 l-16 2 M106 22 l-3 15" ${INK}/>`,
    "b3.table": `<rect x="14" y="14" width="112" height="84" rx="6" fill="#fff" stroke="#1d2b3a" stroke-width="3"/><path d="M14 36 H126 M14 58 H126 M14 78 H126 M52 14 V98 M90 14 V98" stroke="#1d2b3a" stroke-width="2"/>
      <rect x="15" y="15" width="110" height="20" fill="#ffe46b"/><path d="M14 36 H126 M52 14 V36 M90 14 V36" stroke="#1d2b3a" stroke-width="2"/>`
  });

  /* a reading the cadet can trust right now: the voltmeter across a resistor, the ammeter carrying that
     resistor's flow (push ÷ flow then gives exactly that resistor's ohms). Else null, or { flipped } / { noFlow } */
  function measure(s) {
    if (!s || s.short) return null;
    const v = s.meters.V || 0, a = s.meters.A || 0, va = s.find("V.a"), vb = s.find("V.b");
    for (const id of Object.keys(R)) {
      const ra = s.find(`${id}.a`), rb = s.find(`${id}.b`);
      if (!((va === ra && vb === rb) || (va === rb && vb === ra))) continue;
      if (v < -0.05) return { id, flipped: true };
      if (v < 0.05) continue;
      if (a < 0.005) return { id, noFlow: true };
      const want = R[id] * OHMS;
      if (Math.abs(v / a - want) / want < 0.03) return { id, v, a };
    }
    return null;
  }
  const good = s => { const m = measure(s); return m && m.v ? m : null; };

  let rows = [];   // the results table: { id, v, a }

  let artId = 0;
  const stadium = ({ lit } = {}) => {
    const id = "b3s" + (++artId);
    return `<svg viewBox="0 0 400 300" role="img" class="stadium${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "b3.art.lit" : "b3.art.dark")}">
      <defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff3a0" stop-opacity=".8"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      ${[70, 330].map(x => `<path d="M${x} 250 V80" stroke="#5b6470" stroke-width="8"/><rect x="${x - 30}" y="52" width="60" height="30" rx="6" fill="#2d3540"/>
        ${[0, 1, 2].map(k => `<circle class="lamp" cx="${x - 18 + k * 18}" cy="67" r="7"/>`).join("")}
        <circle class="halo" cx="${x}" cy="67" r="70" fill="url(#${id})"/>`).join("")}
      <path d="M0 262 Q100 244 200 254 T400 250 V300 H0Z" fill="#c9a86a"/>
      <ellipse cx="200" cy="230" rx="120" ry="26" fill="#2f8f5b" opacity=".7"/>
      <path d="M90 230 H310" stroke="#e8f6ff" stroke-width="3" stroke-dasharray="10 8" opacity=".6"/>
      <rect x="150" y="96" width="100" height="74" rx="8" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="3"/>
      <path d="M150 118 H250 M150 136 H250 M150 154 H250 M184 96 V170 M218 96 V170" stroke="#9cc1d8" stroke-width="2"/>
      ${lit ? `<path d="M190 200 h20 l-4 18 h-12z M184 186 h32 a16 16 0 0 1 -32 0z" fill="#ffd23a" stroke="#b88a00" stroke-width="2"/>
               <text x="200" y="114" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="13" fill="#1d2b3a">V · A</text>`
            : `<text x="200" y="140" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="26" fill="#e23b3b">?</text>`}
    </svg>`;
  };

  const DEF = {
    id: "b3", kind: "boss",
    uses: ["art", "circuit", "boss"],
    css: `
      #s-hook .scene-label { background: var(--hot); color: #fff; }
      .stadium .lamp { fill: #3b4758; transition: fill .8s; }
      .stadium.lit .lamp { fill: #ffe46b; filter: drop-shadow(0 0 6px #ffe46b); }
      .stadium .halo { opacity: 0; transition: opacity .8s; }
      .stadium.lit .halo { opacity: 1; }
      .badge-scene .score { font: 800 26px var(--font-head); margin-top: 10px; }
      .results { margin-top: 14px; }
      .results h3 { margin: 0 0 6px; font-size: 20px; }
      .results .tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: flex-start; margin-bottom: 10px; }
      .results .live { font-weight: 800; color: var(--muted); }
      .results table { width: 100%; border-collapse: collapse; font-size: 16px; }
      .results th { text-align: left; background: #fff4d1; padding: 6px 8px; font-family: var(--font-head); }
      .results td { padding: 5px 8px; border-top: 2px solid #e3eef6; font-weight: 700; }
      .results td.num { font-variant-numeric: tabular-nums; white-space: nowrap; }
      .results .bar { height: 12px; border-radius: 6px; background: var(--sky); min-width: 4px; }
      .results tr.narrow .bar { background: var(--hot); }
      .results .empty { color: var(--muted); font-weight: 700; }`,
    art: {
      stadium,
      win: () => stadium({ lit: true }) + `<div class="score">${Quest.t("b3.badge.stars", { stars: "⭐".repeat(DEF.stars || 3) })}</div>`
    },
    badge: {
      color: "#3f7fd9", scene: "win",
      art: `<rect x="76" y="70" width="88" height="70" rx="6" fill="#fff" stroke="#fff" stroke-width="3"/><rect x="77" y="71" width="86" height="16" fill="#ffe46b"/>
        <path d="M76 87 H164 M76 105 H164 M76 122 H164 M106 70 V140 M136 70 V140" stroke="#1d2b3a" stroke-width="2"/>
        <path d="M84 160 L104 148 L124 152 L156 132" fill="none" stroke="#5fd38d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    scenes: [
      { type: "story", id: "hook", art: "stadium", label: "b3.label" },
      { type: "widget", id: "brief", widget: "boss-brief", next: "btn.letsBuild", config: { goals: GOALS } },
      { type: "widget", id: "play", widget: "race", config: {
        parts: [
          { id: "B", type: "battery", x: 30, y: 410, cells: 2 },
          { id: "R", type: "rheo", x: 30, y: 100 },
          { id: "A", type: "ameter", x: 330, y: 40 },
          { id: "V", type: "vmeter", x: 580, y: 40 },
          { id: "X", type: "res", x: 340, y: 300, r: R.X, labelKey: "b3.play.wide" },
          { id: "Y", type: "res", x: 590, y: 300, r: R.Y, labelKey: "b3.play.narrow" }
        ],
        nominal: 3, height: 540, load: { levels: { R: 0.5 } },
        help: ["sim.help", "b3.play.helpDial"],
        goals: GOALS, lit: "reading", closeit: "b3.play.readNow", advise: "advise",
        win: ["b3.play.win", "b3.play.ohm"]
      } },
      { type: "build", next: "btn.drawTime" },
      { type: "draw", stamps: ["b3.table", "b3.vmeter", "b3.ameter", "b3.rheo", "b3.res", "sym.battery", "pic.arrow"] },
      { type: "badge" }
    ],

    hooks: {
      /* goals, checked live on the board and the results table */
      measure: board => !!good(board.state),
      dimmer(board) {
        if (!good(board.state)) return false;
        const lo = board.solve({ levels: { R: 1 } }).meters.A, hi = board.solve({ levels: { R: 0 } }).meters.A;
        return hi > lo * 1.5;
      },
      morePush: () => Object.keys(R).some(id => {
        const v = rows.filter(r => r.id === id).map(r => r.v);
        return v.length >= 3 && Math.max(...v) - Math.min(...v) >= 0.6;
      }),
      narrower: () => Object.keys(R).every(id => rows.some(r => r.id === id)),
      noShort: board => !board.state.short && !board.solve({ levels: { R: 0 } }).short,
      /* all goals met: do the meters really show a result right now? */
      reading: s => !!good(s),
      advise(s, board, api) {
        const m = measure(s);
        if (m && m.flipped) { api.say("b3.play.flipV"); return; }
        if (m && m.noFlow) { api.say("b3.play.noFlow"); return; }
        if (!m) return;
        if (!rows.length) api.say("b3.play.record");
        else if (rows.filter(r => r.id === m.id).length < 3) api.say("b3.play.slideMore");
        else if (!rows.some(r => r.id !== m.id)) api.say("b3.play.swap");
      }
    },

    widgets: {
      /* the boss board plus a results table: "write down" records the meters' reading */
      race: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          el.innerHTML = `<div class="race-board"></div>
            <div class="panel results">
              <h3>${t("b3.table.title")}</h3>
              <div class="tools"><button class="btn small" type="button" data-act="write">${t("b3.table.write")}</button><span class="live"></span></div>
              <table><thead><tr><th>${t("b3.table.slide")}</th><th>${t("b3.table.push")}</th><th>${t("b3.table.flow")}</th><th></th></tr></thead><tbody></tbody></table>
            </div>`;
          rows = [];
          const num = (v, d) => v.toLocaleString(Quest.i18n.lang, { minimumFractionDigits: d, maximumFractionDigits: d });
          const body = el.querySelector("tbody"), live = el.querySelector(".live"), write = el.querySelector('[data-act="write"]');
          function paint(s) {
            const m = good(s);
            write.disabled = !m;
            live.textContent = m ? t("b3.table.now", { v: num(m.v, 1), a: num(m.a, 2), slide: t(`b3.table.${m.id}`) }) : t("b3.table.noReading");
            const sorted = rows.slice().sort((p, q) => p.id.localeCompare(q.id) || p.v - q.v);
            body.innerHTML = sorted.length ? sorted.map(r => `<tr class="${r.id === "Y" ? "narrow" : ""}"><td>${t(`b3.table.${r.id}`)}</td>
                <td class="num">${num(r.v, 1)} V</td><td class="num">${num(r.a, 2)} A</td>
                <td style="width:30%"><div class="bar" style="width:${Math.round(100 * r.a / 0.3)}%"></div></td></tr>`).join("")
              : `<tr><td colspan="4" class="empty">${t("b3.table.empty")}</td></tr>`;
          }
          const api = Quest.widgets.boss.mount(el.querySelector(".race-board"), cfg, ctx);
          const board = api.board, inner = board.onChange;
          board.onChange = (s, reason) => { paint(s); inner(s, reason); };
          write.onclick = () => {
            const m = good(board.state); if (!m) return;
            if (rows.some(r => r.id === m.id && Math.abs(r.v - m.v) < 0.05)) { Quest.toast(t("b3.table.same")); return; }
            rows.push({ id: m.id, v: m.v, a: m.a });
            if (rows.length > 12) rows.shift();
            Sfx.pop(); board.update("record");
          };
          /* the boss's Reset clears the board first; then clear the table and re-check the goals */
          el.querySelector('[data-act="reset"]').addEventListener("click", () => { rows = []; board.update("load"); });
          paint(board.state);
          return api;
        }
      }
    }
  };
  Quest.mission(DEF);
})();
