/* Mission 3 · Pulpo's Secret Code — circuit symbols and blueprints. Texts: i18n/<lang>/m03.js */
(function () {
  const { t, Sfx } = Quest;
  const lit = s => s.bulbs.L > CircuitBoard.LIT;
  const touches = (board, end, part) => ["a", "b"].some(k => board.sameNet(end, `${part}.${k}`));
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  const shake = el => { el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong"); Sfx.wrong(); };

  const BP1 = { top: ["sym.switchOpen", "sym.lamp"], bottom: ["sym.battery"] };
  const BP2 = { top: ["sym.lamp"], bottom: ["sym.battery", "sym.switchOpen"] };
  const KEYS = [["battery", "pic.battery", "sym.battery"], ["lamp", "pic.bulb", "sym.lamp"],
    ["switchOpen", "pic.switch", "sym.switchOpen"], ["switchClosed", "pic.switchClosed", "sym.switchClosed"], ["wire", "pic.wire", "sym.wire"]];
  const QUIZ = [
    [{ top: ["sym.switchClosed", "sym.lamp"], bottom: ["sym.battery"] }, true],
    [{ top: ["sym.switchOpen", "sym.lamp"], bottom: ["sym.battery"] }, false],
    [{ top: ["sym.lamp"], bottom: ["sym.battery"], gap: "right" }, false],
    [{ top: ["sym.lamp", "sym.lamp"], bottom: ["sym.battery", "sym.switchClosed"] }, true]
  ];

  /* blueprint paper: dark with ??? in the hook, glowing on the badge */
  const blueprint = ({ lit } = {}) => lit
    ? `<div class="bp-paper lit">${Quest.Art.diagram(BP2)}</div>`
    : `<div class="bp-paper dark">${Quest.Art.diagram(BP1)}<div class="qmarks">???</div></div>`;
  const buildPlan = () => `<div class="bp-paper"><div class="bp-title">${t("m03.build.blueprint")}</div>${Quest.Art.diagram(BP2)}</div>`;

  Quest.mission({
    id: "m03", n: 3,
    uses: ["art", "circuit", "circuit-quest"],
    css: `
      .bp-paper { position: relative; border-radius: 18px; padding: 14px; overflow: hidden;
        background: linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px) 0 0 / 24px 24px,
                    linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px) 0 0 / 24px 24px, #1f5fa8;
        box-shadow: inset 0 0 0 3px rgba(255,255,255,.25); }
      .bp-paper svg { width: 100%; height: auto; display: block; filter: invert(1) hue-rotate(180deg) brightness(1.4); transition: opacity 1s, filter 1s; }
      .bp-paper.dark { background-color: #0f2c50; }
      .bp-paper.dark svg { opacity: .18; filter: invert(1) blur(2px); }
      .bp-paper .qmarks { position: absolute; inset: 0; display: grid; place-items: center; font: 800 90px var(--font-head); color: rgba(255,228,107,.85); letter-spacing: 20px; }
      .bp-paper.lit { box-shadow: inset 0 0 0 3px #ffe46b, 0 0 40px rgba(255,228,107,.5); }
      .bp-title { font: 800 14px var(--font-head); letter-spacing: .1em; text-transform: uppercase; color: #cfe6ff; margin-bottom: 6px; }
      #s-build .panel.mini { background: none; padding: 0; box-shadow: none; }

      .match { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
      .match h3 { margin: 0 0 8px; font-size: 20px; }
      .mcol .list { display: grid; gap: 10px; }
      .mitem { display: flex; align-items: center; gap: 12px; width: 100%; background: #fff; border: 4px solid #d5e6f2; border-radius: 18px; padding: 6px 12px; cursor: pointer; font: 800 18px var(--font-head); color: var(--text); text-align: left; transition: .2s; }
      .mitem svg { width: 84px; height: 66px; flex: none; }
      .mitem:hover { border-color: var(--accent); }
      .mitem.sel { border-color: var(--bg-light); background: #e6f3fb; transform: scale(1.03); }
      .mitem.done { border-color: var(--good); background: #ecfbf2; cursor: default; }
      .mitem.wrong { animation: shakeX .4s; border-color: var(--hot); }
      .mitem .pair { margin-left: auto; font-size: 22px; }

      .quiz { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; }
      .qcard { background: #fff; color: var(--text); border-radius: 18px; padding: 12px; border: 4px solid transparent; box-shadow: var(--shadow); }
      .qcard svg { width: 100%; height: auto; }
      .qcard .qbtns { display: flex; gap: 8px; flex-wrap: wrap; }
      .qcard .qbtns button { flex: 1; font: 800 15px var(--font-head); border: 3px solid #d5e6f2; border-radius: 12px; background: #f3f9fd; padding: 8px 6px; cursor: pointer; color: var(--text); }
      .qcard.ok { border-color: var(--good); }
      .qcard.ok .qbtns { display: none; }
      .qcard .why { display: none; font-weight: 700; font-size: 16px; margin: 6px 0 0; color: #0f5132; }
      .qcard.ok .why { display: block; }
      .qcard.wrong { animation: shakeX .4s; }

      .play-grid { display: grid; grid-template-columns: 250px 1fr; gap: 14px; align-items: start; }
      @media (max-width: 760px) { .play-grid, .match { grid-template-columns: 1fr; } }`,
    art: { blueprint, buildPlan },
    badge: {
      color: "#1f5fa8", scene: "blueprint",
      art: `<g stroke="#ffe46b" stroke-width="6" fill="none" stroke-linecap="round">
        <path d="M58 118 H92 M148 118 H182"/><circle cx="120" cy="118" r="28"/><path d="M100 98 L140 138 M140 98 L100 138"/></g>`
    },
    scenes: [
      { type: "story", art: "blueprint" },
      { type: "widget", id: "code", widget: "match", next: "btn.gotIt" },
      { type: "widget", id: "read", widget: "quiz", next: "btn.letsBuild" },
      { type: "widget", id: "play", widget: "blueprint-quest", config: {
        parts: [
          { id: "B", type: "battery", x: 40, y: 262 },
          { id: "S", type: "switch", x: 310, y: 54 },
          { id: "L", type: "bulb", x: 560, y: 262 }
        ],
        help: ["sim.help", "sim.helpSwitch"],
        levels: [
          { name: "m03.play.l1name", intro: "m03.play.l1intro", hint: "m03.play.hint1", win: "m03.play.l1win", check: "plan1", plan: BP1,
            load: { wires: [], switches: { S: false } } },
          { name: "m03.play.l2name", intro: "m03.play.l2intro", hint: "m03.play.hint2", win: "m03.play.l2win", check: "plan2", plan: BP2,
            load: { wires: [], switches: { S: false } } }
        ]
      } },
      { type: "build", art: "buildPlan" },
      { type: "mystery", opts: [["world", "🌍"], ["rule", "🚫"], ["secret", "🤫"]], correct: "world" },
      { type: "draw", strokes: 6, stamps: ["sym.battery", "sym.lamp", "sym.switchOpen", "sym.switchClosed", "sym.wire"] },
      { type: "badge" }
    ],

    hooks: {
      /* level 1: + → switch → bulb → −   level 2: + → bulb → switch → − */
      plan1(s, board, api) { follows(s, board, api, () => touches(board, "B.p", "S") && touches(board, "B.n", "L")); },
      plan2(s, board, api) { follows(s, board, api, () => touches(board, "B.p", "L") && touches(board, "B.n", "S")); }
    },

    widgets: {
      /* tap a kit part, then its symbol */
      match: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="match">
            <div class="mcol"><h3>${t("m03.code.parts")}</h3><div class="list">${shuffle(KEYS).map(([k, pic]) =>
              `<button class="mitem" type="button" data-k="${k}">${Quest.Art.svg(pic)}<span>${t("m03.names." + k)}</span><span class="pair"></span></button>`).join("")}</div></div>
            <div class="mcol"><h3>${t("m03.code.symbols")}</h3><div class="list">${shuffle(KEYS).map(([k, , sym]) =>
              `<button class="mitem" type="button" data-k="${k}" aria-label="?">${Quest.Art.svg(sym)}<span class="nm"></span><span class="pair"></span></button>`).join("")}</div></div>
          </div>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m03.code.hint");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const [left, right] = el.querySelectorAll(".list");
          let pick = null, matched = 0;
          left.addEventListener("click", e => {
            const b = e.target.closest(".mitem"); if (!b || b.classList.contains("done")) return;
            left.querySelectorAll(".mitem").forEach(x => x.classList.toggle("sel", x === b)); pick = b; Sfx.click();
          });
          right.addEventListener("click", e => {
            const b = e.target.closest(".mitem"); if (!b || b.classList.contains("done")) return;
            if (!pick) { Quest.toast(t("m03.code.hint")); return; }
            if (b.dataset.k !== pick.dataset.k) { shake(b); ctx.say("m03.code.wrong"); return; }
            matched++;
            [pick, b].forEach(x => { x.classList.remove("sel", "wrong"); x.classList.add("done"); x.querySelector(".pair").textContent = "✓"; });
            b.querySelector(".nm").textContent = t("m03.names." + b.dataset.k);
            Sfx.ding(); Quest.toast(t("m03.code.right")[matched - 1] || "✓"); pick = null;
            hint.textContent = t("m03.code.progress", { n: matched });
            if (matched === KEYS.length) { ctx.unlock(); ctx.react("jump"); ctx.say("m03.code.done"); }
          });
        }
      },

      /* will the bulb light up? one card per blueprint */
      quiz: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="quiz">${QUIZ.map(([spec], i) => `<div class="qcard" data-i="${i}">${Quest.Art.diagram(spec)}
            <div class="qbtns"><button type="button" data-v="1">${t("m03.read.yes")}</button><button type="button" data-v="0">${t("m03.read.no")}</button></div>
            <p class="why">✓ ${t("m03.read.why")[i]}</p></div>`).join("")}</div>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m03.read.progress", { n: 0 });
          ctx.el.querySelector(".continue-row").prepend(hint);
          let solved = 0;
          el.addEventListener("click", e => {
            const b = e.target.closest("button[data-v]"); if (!b) return;
            const card = b.closest(".qcard");
            if ((b.dataset.v === "1") !== QUIZ[+card.dataset.i][1]) { shake(card); ctx.say("m03.read.wrong"); return; }
            card.classList.add("ok"); Sfx.ding(); solved++;
            hint.textContent = t("m03.read.progress", { n: solved });
            if (solved === QUIZ.length) { ctx.unlock(); ctx.say("m03.read.done"); }
          });
        }
      },

      /* the circuit-quest board with the level's blueprint (level.plan) beside it */
      "blueprint-quest": {
        mount(el, cfg, ctx) {
          const api = Quest.widgets["circuit-quest"].mount(el, cfg, ctx);
          const sim = el.querySelector(".sim");
          sim.insertAdjacentHTML("beforebegin", `<div class="play-grid"><div class="bp-paper"><div class="bp-title">${t("m03.play.blueprint")}</div><div class="plan"></div></div></div>`);
          el.querySelector(".play-grid").appendChild(sim);
          /* circuit-quest has no level event: redraw the plan when the level name changes */
          const name = el.querySelector(".level-name"), plan = el.querySelector(".plan");
          new MutationObserver(() => {
            const L = cfg.levels.find(l => t(l.name) === name.textContent);
            if (L) plan.innerHTML = Quest.Art.diagram(L.plan);
          }).observe(name, { childList: true });
          return api;
        }
      }
    }
  });

  /* lit, switch in the loop, and built the way the blueprint says? */
  function follows(s, board, api, ok) {
    if (!lit(s)) {
      if (!board.switches.S && lit(board.solve({ switches: { S: true } }))) api.say("sim.closeit");
      else if (s.find("L.a") === s.find("L.b") && board.wires.length) api.say("sim.bypass");
      return;
    }
    if (lit(board.solve({ switches: { S: false } }))) { api.say("sim.noswitch"); return; }
    if (!ok()) { api.say("m03.play.mismatch"); return; }
    api.win();
  }
})();
