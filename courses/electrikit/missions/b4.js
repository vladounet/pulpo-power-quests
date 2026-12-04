/* Final Boss · Re-light Voltopia — the whole course in one invention. Texts: i18n/<lang>/b4.js */
(function () {
  const LIT = () => CircuitBoard.LIT;
  const FULL = 0.8;                       // "full brightness": the lamp gets (almost) the whole push
  const INVENTIONS = ["car", "trolley", "combo"];
  const STORE = () => Quest.courseKey("inventor");   // { name, invention }: only in this browser, never sent anywhere
  const saved = () => Quest.store.get(STORE(), {}) || {};
  const save = patch => Quest.store.set(STORE(), Object.assign(saved(), patch));

  /* new stamps for the drawing pad (140×110 box; symbol ends at (10,55) and (130,55)) */
  const INK = `stroke="#1d2b3a" stroke-width="4" stroke-linecap="round" fill="none"`;
  Quest.Art.add({
    "b4.motor": `<path d="M10 55 H40 M100 55 H130" ${INK}/><circle cx="70" cy="55" r="30" ${INK}/><text x="70" y="67" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="34" fill="#1d2b3a">M</text>`,
    "b4.fan": `<rect x="44" y="62" width="52" height="36" rx="8" fill="#9aa3ad" stroke="#6d7781" stroke-width="3"/><rect x="66" y="44" width="8" height="20" fill="#6d7781"/>
      <g transform="translate(70 38)"><path d="M0 0 C-9 -28 9 -28 0 0 C28 -9 28 9 0 0 C9 28 -9 28 0 0 C-28 9 -28 -9 0 0Z" fill="#3fa9f5" stroke="#1f6fa8" stroke-width="2"/><circle r="5" fill="#1d2b3a"/></g>
      <path d="M108 26 q10 12 0 24 M120 20 q16 18 0 36" stroke="#7cc8ff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    "b4.car": `<path d="M18 70 V54 Q22 40 40 38 L56 24 H92 L108 38 Q122 40 124 54 V70Z" fill="#3fa9f5" stroke="#1f6fa8" stroke-width="3"/>
      <path d="M60 30 H88 L98 40 H52Z" fill="#dff3ff"/><circle cx="42" cy="74" r="13" fill="#2d3540"/><circle cx="102" cy="74" r="13" fill="#2d3540"/>
      <circle cx="42" cy="74" r="5" fill="#c3cbd3"/><circle cx="102" cy="74" r="5" fill="#c3cbd3"/><circle cx="120" cy="52" r="5" fill="#ffe46b"/>`
  });

  /* Voltopia from the reef: every district the cadet lit glows (and flickers: the storm is coming back),
     Abyss Harbour on the right is still dark. lit: the whole city shines, with fireworks. */
  let artId = 0;
  const city = ({ lit } = {}) => {
    const id = "b4c" + (++artId);
    // [x, width, height, roof] — the last four are Abyss Harbour
    const B = [[18, 34, 120, "dome"], [56, 26, 160, "spire"], [86, 40, 100, "flat"], [130, 30, 140, "dome"], [164, 44, 118, "flat"],
               [212, 28, 170, "spire"], [244, 40, 92, "flat"], [292, 30, 130, "dome"], [326, 26, 104, "flat"], [356, 30, 150, "spire"]];
    const HARBOUR = 7;
    const ground = 250;
    let n = 0;
    const blds = B.map(([x, w, h, roof], i) => {
      const y = ground - h, dark = !lit && i >= HARBOUR;
      const top = roof === "dome" ? `<path d="M${x} ${y} a${w / 2} ${w / 2.4} 0 0 1 ${w} 0Z" fill="${dark ? "#14233a" : "#2c5a86"}"/>`
        : roof === "spire" ? `<path d="M${x + 4} ${y} L${x + w / 2} ${y - 26} L${x + w - 4} ${y}Z" fill="${dark ? "#14233a" : "#2c5a86"}"/>` : "";
      let wins = "";
      for (let wy = y + 12; wy < ground - 14; wy += 18)
        for (let wx = x + 6; wx < x + w - 8; wx += 12)
          wins += `<rect class="w ${dark ? "off" : "on"}" style="animation-delay:${((n++ * 0.37) % 3).toFixed(2)}s" x="${wx}" y="${wy}" width="6" height="9" rx="1.5"/>`;
      return `${top}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${dark ? "#14233a" : "#21486e"}"/>${wins}`;
    }).join("");
    const fw = (x, y, c, d) => `<g transform="translate(${x} ${y})"><g class="fw" style="animation-delay:${d}s">${
      [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 0 L0 -22" stroke="${c}" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#fff"/></g></g>`;
    return `<svg viewBox="0 0 400 300" role="img" class="vcity${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "b4.art.lit" : "b4.art.dark")}">
      <defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff3a0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3a0" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="300" rx="18" fill="${lit ? "#16608a" : "#0b2c47"}"/>
      ${lit ? `<circle cx="200" cy="150" r="190" fill="url(#${id})"/>` + fw(70, 50, "#ffe46b", 0) + fw(200, 34, "#ff7ab8", .6) + fw(330, 56, "#7cf5c8", 1.2) + fw(140, 70, "#7cc8ff", 1.8) + fw(270, 80, "#ffb35c", 2.4)
            : `<g class="storm"><path d="M262 40 q10 -22 34 -14 q14 -18 36 -4 q24 -4 26 20 q14 10 2 22 H262 q-16 -10 0 -24z" fill="#3a4a63"/>
                 <path d="M318 70 l-10 22 h12 l-8 22" stroke="#ffe46b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
      ${blds}
      <path d="M0 ${ground} Q100 ${ground - 10} 200 ${ground - 2} T400 ${ground - 4} V300 H0Z" fill="#c9a86a"/>
      <path d="M24 300 Q16 262 30 232 Q40 264 34 300Z M372 300 Q382 258 364 226 Q356 264 362 300Z" fill="#2f8f5b"/>
      ${lit ? `<text x="200" y="284" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="20" fill="#fff">VOLTOPIA ✦</text>` : ""}
    </svg>`;
  };

  const GOALS = [
    { key: "b4.brief.goals.0", check: "lamp" },
    { key: "b4.brief.goals.1", check: "fan" },
    { key: "b4.brief.goals.2", check: "sign" },
    { key: "b4.brief.goals.3", check: "alarm" },
    { key: "b4.brief.goals.4", check: "mainOff" },
    { key: "b4.brief.goals.5", check: "noShort" }
  ];
  /* the harbour with the main switch S and the gate sensor R set as asked (R true: magnet near = gate open) */
  const at = (board, S, R) => board.solve({ switches: { S, R } });
  const both = f => [true, false].every(f);
  const anyOn = s => s.bulbs.L > LIT() || Math.abs(s.motors.M) > LIT() || s.buzzers.Z > LIT() || s.leds.D > LIT();

  const DEF = {
    id: "b4", kind: "final",
    uses: ["art", "circuit", "boss"],
    css: `
      #s-hook .scene-label { background: var(--hot); color: #fff; }
      svg.vcity { width: 100%; height: auto; display: block; }
      .vcity .w.on { fill: #ffe46b; animation: flicker 3s steps(1) infinite; }
      .vcity .w.off { fill: #24344c; }
      .vcity.lit .w.on { animation: twinkle 2.4s ease-in-out infinite; filter: drop-shadow(0 0 3px #ffe46b); }
      @keyframes flicker { 0%, 100% { opacity: 1; } 47% { opacity: .25; } 50% { opacity: 1; } 53% { opacity: .4; } }
      @keyframes twinkle { 50% { opacity: .7; } }
      .vcity .storm { animation: drift 5s ease-in-out infinite alternate; }
      @keyframes drift { to { transform: translateX(-24px); } }
      .vcity .fw { opacity: 0; animation: burst 3s ease-out infinite; }
      @keyframes burst { 0% { opacity: 0; transform: scale(.2); } 15% { opacity: 1; } 60% { opacity: 0; transform: scale(1.3); } 100% { opacity: 0; } }
      #s-badge .badge-scene { max-width: 680px; }
      .badge-scene .score { font: 800 26px var(--font-head); margin-top: 10px; }

      .b4-inv { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 14px; }
      .b4-inv button { display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; background: #fff; color: var(--text);
        border: 4px solid #d5e6f2; border-radius: var(--radius); padding: 12px 10px; font: inherit; cursor: pointer; box-shadow: var(--shadow); }
      .b4-inv button svg { width: 112px; height: 88px; }
      .b4-inv button strong { font: 800 20px var(--font-head); }
      .b4-inv button small { font-weight: 700; color: var(--muted); }
      .b4-inv button.on { border-color: var(--accent); background: #fff7d6; }
      .b4-plan[hidden] { display: none; }
      .b4-plan h3 { margin: 0 0 6px; font-size: 22px; }
      .b4-plan .needs { margin: 0 0 10px; padding-left: 20px; font-weight: 700; }
      .b4-plan .note { background: #eef5fb; border-radius: 12px; padding: 10px 14px; font-weight: 700; margin-bottom: 12px; }
      @media (max-width: 640px) { .b4-inv { grid-template-columns: 1fr; } .b4-inv button { flex-direction: row; text-align: left; } .b4-inv button svg { width: 70px; height: 55px; flex: none; } }

      .b4-sign { display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: 16px; align-items: start; }
      .b4-sign label { display: block; font-weight: 800; margin-bottom: 6px; }
      .b4-sign input { width: 100%; box-sizing: border-box; font: 800 22px var(--font-head); padding: 10px 14px; border-radius: 14px; border: 3px solid #d5e6f2; }
      .b4-sign input:focus { outline: none; border-color: var(--accent); }
      .b4-sign .ghost { color: var(--text); background: #eef5fb; }
      .b4-sign .row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
      .b4-sign .privacy { font-size: 14px; color: var(--muted); font-weight: 600; margin: 10px 0 0; }
      .b4-cert { background: #fffdf4; color: #1d2b3a; border: 10px double #d9a21b; border-radius: 18px; padding: 22px 18px; text-align: center; }
      .b4-cert .ct { font: 800 30px var(--font-head); margin: 0; color: #b3431f; }
      .b4-cert .cs { font-weight: 700; margin: 6px 0; }
      .b4-cert .cn { font: 800 40px var(--font-head); color: #1f6fa8; border-bottom: 3px solid #d9a21b; display: inline-block; min-width: 60%; min-height: 54px; margin: 4px 0 8px; font-style: italic; overflow-wrap: anywhere; }
      .b4-cert .ci { font: 800 22px var(--font-head); color: #2f6b1c; }
      .b4-cert .cbadge svg { width: 150px; height: auto; }
      .b4-cert .sigs { display: flex; flex-wrap: wrap; justify-content: space-around; gap: 12px; margin-top: 12px; font-size: 14px; font-weight: 700; }
      .b4-cert .sigs span { display: block; font: 800 20px var(--font-head); color: #1d2b3a; border-bottom: 2px solid #9aa3ad; min-width: 90px; padding-bottom: 2px; margin-bottom: 4px; overflow-wrap: anywhere; }
      @media (max-width: 760px) { .b4-sign { grid-template-columns: minmax(0, 1fr); } .b4-cert .cn { font-size: 32px; } }
      @media print {
        body * { visibility: hidden !important; }
        .b4-cert, .b4-cert * { visibility: visible !important; }
        .b4-cert { position: fixed; left: 0; top: 0; width: 100%; box-sizing: border-box; }
      }`,
    art: {
      city,
      win: () => city({ lit: true }) + `<div class="score">${Quest.t("b4.badge.stars", { stars: "⭐".repeat(DEF.stars || 3) })}</div>`
    },
    badge: {
      color: "#d9a21b", scene: "win",
      art: `<path d="M78 150 L84 96 L104 120 L120 84 L136 120 L156 96 L162 150Z" fill="#ffe46b" stroke="#fff6b0" stroke-width="3"/>
        <path d="M124 100 L110 126 H122 L114 146 L134 116 H122 L130 100Z" fill="#ff7a59" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="84" cy="92" r="6" fill="#7cc8ff"/><circle cx="156" cy="92" r="6" fill="#7cc8ff"/><circle cx="120" cy="80" r="6" fill="#5fe08d"/>`
    },
    scenes: [
      { type: "story", id: "hook", art: "city", label: "b4.label" },
      { type: "cards", id: "toolbox", items: [{ id: "z1" }, { id: "z2" }, { id: "z3" }, { id: "z4" }] },
      { type: "widget", id: "brief", widget: "boss-brief", next: "btn.letsBuild", config: { goals: GOALS } },
      { type: "widget", id: "play", widget: "boss", config: {
        parts: [
          { id: "S", type: "switch", x: 30, y: 110, labelKey: "b4.play.main" },
          { id: "R", type: "reed", x: 290, y: 110, labelKey: "b4.play.sensor" },
          { id: "Z", type: "buzzer", x: 590, y: 110, labelKey: "b4.play.alarm" },
          { id: "L", type: "bulb", x: 40, y: 360, labelKey: "b4.play.lamp" },
          { id: "M", type: "motor", x: 320, y: 360, labelKey: "b4.play.fan" },
          { id: "D", type: "led", x: 590, y: 360, labelKey: "b4.play.sign" },
          { id: "B", type: "battery", x: 270, y: 560, cells: 2 }
        ],
        height: 690, load: { switches: { S: false, R: false } },
        help: ["sim.help", "sim.helpSwitch", "b4.play.helpMagnet"],
        goals: GOALS, lit: "allOn", closeit: "b4.play.closeit", advise: "advise",
        win: ["b4.play.win", { t: "b4.play.test", mood: "happy" }]
      } },
      { type: "widget", id: "invent", widget: "invent", next: "btn.drawTime" },
      { type: "draw", next: "btn.gotIt", stamps: ["sym.battery", "sym.switchOpen", "sym.lamp", "sym.led", "sym.buzzer", "b4.motor", "pic.magnet", "pic.reed", "b4.fan", "b4.car", "pic.arrow"] },
      { type: "widget", id: "sign", widget: "sign", next: "btn.finish" },
      { type: "badge" }
    ],

    hooks: {
      lamp: board => both(R => at(board, true, R).bulbs.L > FULL),
      fan: board => both(R => at(board, true, R).motors.M > LIT()),
      sign: board => both(R => at(board, true, R).leds.D > LIT()),
      alarm: board => at(board, true, true).buzzers.Z > LIT() && at(board, true, false).buzzers.Z <= LIT(),
      mainOff: board => both(R => !anyOn(at(board, false, R))) && [true, false].some(R => anyOn(at(board, true, R))),
      noShort: board => both(S => both(R => !at(board, S, R).short)),
      /* the harbour really works right now: lamp, fan and sign on (the alarm waits for the gate) */
      allOn: s => s.bulbs.L > LIT() && s.motors.M > LIT() && s.leds.D > LIT(),
      advise(s, board, api) {
        if (!board.switches.S && anyOn(s)) { api.say("b4.play.noMain"); return; }
        if (s.motors.M < -LIT()) { api.say("b4.play.backwards"); return; }
        if (s.reversed.D) { api.say("b4.play.ledBack"); return; }
        if (s.bulbs.L > LIT() && s.bulbs.L <= FULL) { api.say("b4.play.dim"); return; }
        if (s.buzzers.Z > LIT() && !board.switches.R) api.say("b4.play.alarmAlways");
      }
    },

    widgets: {
      /* choose your invention: three real builds, each with what it needs and an honest note about the kit */
      invent: {
        mount(el, cfg, ctx) {
          const t = ctx.t, P = "b4.invent.opts.";
          const pics = { car: "b4.car", trolley: "b4.fan", combo: "pic.buzzer" };
          el.innerHTML = `<div class="b4-inv">${INVENTIONS.map(k => `<button type="button" data-inv="${k}">${ctx.art(pics[k])}
              <span><strong>${t(P + k + ".name")}</strong><br><small>${t(P + k + ".tag")}</small></span></button>`).join("")}</div>
            <div class="panel b4-plan" hidden><h3></h3><p class="lead"></p><ul class="needs"></ul><div class="note"></div><ul class="checklist"></ul></div>`;
          const plan = el.querySelector(".b4-plan");
          const row = ctx.el.querySelector(".continue-row");
          const skip = document.createElement("button");
          skip.className = "skip"; skip.type = "button"; skip.textContent = t("btn.skipKit");
          skip.onclick = () => { ctx.unlock(); ctx.next(); };
          row.prepend(skip);
          const pick = k => {
            Quest.Sfx.pop(); DEF.invention = k; save({ invention: k });
            el.querySelectorAll("[data-inv]").forEach(b => b.classList.toggle("on", b.dataset.inv === k));
            plan.hidden = false;
            plan.querySelector("h3").innerHTML = t(P + k + ".name");
            plan.querySelector(".lead").innerHTML = t(P + k + ".what");
            plan.querySelector(".needs").innerHTML = t(P + k + ".needs").map(x => `<li>${x}</li>`).join("");
            plan.querySelector(".note").innerHTML = t(P + k + ".note");
            Quest.checklist(plan.querySelector(".checklist"), t(P + k + ".steps"), () => {
              ctx.unlock(); Quest.Sfx.ding(); ctx.react("jump"); ctx.say(P + k + ".done");
            });
            ctx.say(P + k + ".say");
          };
          el.querySelector(".b4-inv").addEventListener("click", e => { const b = e.target.closest("[data-inv]"); if (b) pick(b.dataset.inv); });
          return { enter: () => ctx.say([].concat(t(ctx.k("intro")), t("build.safety"))) };
        }
      },

      /* the Inventor's certificate: the cadet types a first name and signs. Kept in this browser only. */
      sign: {
        mount(el, cfg, ctx) {
          const t = ctx.t, C = "b4.sign.cert.";
          el.innerHTML = `<div class="b4-sign">
            <div class="panel"><label for="b4-name">${t("b4.sign.nameLabel")}</label>
              <input id="b4-name" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="${t("b4.sign.placeholder")}">
              <div class="row"><button class="btn small" type="button" data-sign>${t("b4.sign.signBtn")}</button>
                <button class="btn small ghost" type="button" data-print disabled>${t("b4.sign.print")}</button></div>
              <p class="privacy">${t("b4.sign.privacy")}</p>
              <div class="star-moment"><span class="s">★</span><span>${t("b4.sign.star")}</span></div></div>
            <div class="b4-cert" role="region" aria-label="${t(C + "title")}">
              <p class="ct">${t(C + "title")}</p>
              <div class="cbadge">${Quest.badgeSVG(DEF.badge.art, t("b4.badge.name"), DEF.badge.color)}</div>
              <p class="cs">${t(C + "certifies")}</p>
              <div class="cn"></div>
              <p class="cs">${t(C + "relit")}</p>
              <p class="ci"></p>
              <div class="sigs"><div><span>Pulpo 🐙</span>${t(C + "pulpo")}</div><div><span class="sn">&nbsp;</span>${t(C + "inventor")}</div><div><span class="sd"></span>${t(C + "date")}</div></div>
            </div></div>`;
          const input = el.querySelector("input"), printBtn = el.querySelector("[data-print]");
          const paint = name => {
            el.querySelector(".cn").textContent = name;
            el.querySelector(".sn").textContent = name || " ";
            const k = DEF.invention || saved().invention;
            el.querySelector(".ci").innerHTML = INVENTIONS.includes(k) ? t(`b4.invent.opts.${k}.name`) : t(C + "anything");
            el.querySelector(".sd").textContent = new Date().toLocaleDateString(Quest.i18n.lang);
          };
          const sign = () => {
            const name = input.value.replace(/\s+/g, " ").trim().slice(0, 24);
            if (!name) { ctx.say("b4.sign.empty"); input.focus(); return; }
            save({ name }); paint(name);
            printBtn.disabled = false; Quest.Sfx.win(); Quest.confetti(); ctx.react("jump");
            ctx.say("b4.sign.signed"); ctx.unlock();
          };
          el.querySelector("[data-sign]").onclick = sign;
          input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); sign(); } });
          printBtn.onclick = () => { Quest.Sfx.click(); window.print(); };
          return {
            enter() {
              input.value = saved().name || "";
              paint("");
              ctx.say(ctx.k("intro"));
            }
          };
        }
      }
    }
  };
  Quest.mission(DEF);
})();
