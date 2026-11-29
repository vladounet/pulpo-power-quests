/* Mission 4 · Conductor Detective — conductors and insulators. Texts: i18n/<lang>/m04.js */
(function () {
  const OBJ = [
    { k: "coin", icon: "🪙", r: 0.05, c: true }, { k: "duck", icon: "🦆", r: Infinity, c: false },
    { k: "key", icon: "🔑", r: 0.05, c: true }, { k: "wood", icon: "🪵", r: Infinity, c: false },
    { k: "graphite", icon: "✏️", r: 2, c: true }, { k: "clip", icon: "📎", r: 0.05, c: true },
    { k: "sock", icon: "🧦", r: Infinity, c: false }, { k: "spoon", icon: "🥄", r: 0.05, c: true }
  ];

  const office = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="office${lit ? " lit" : ""}">
      <rect width="400" height="300" rx="18" fill="#0b2c47"/>
      <path d="M0 255 Q80 235 160 250 T400 245 V300 H0Z" fill="#c9a86a"/>
      <rect x="110" y="110" width="180" height="140" rx="6" fill="#8c5a3c"/>
      <path d="M95 115 L200 50 L305 115Z" fill="#5b3a28"/>
      <rect x="135" y="140" width="50" height="45" rx="6" class="win"/><rect x="215" y="140" width="50" height="45" rx="6" class="win"/>
      <rect x="180" y="200" width="40" height="50" rx="4" fill="#3a2418"/>
      <rect x="140" y="86" width="120" height="24" rx="6" fill="#f2e6c8"/>
      <text x="200" y="104" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15" fill="#3a2418">${Quest.t("m04.art.sign")}</text>
      <g class="glass-mag"><circle cx="330" cy="200" r="24" fill="rgba(200,240,255,.35)" stroke="#f6b90b" stroke-width="7"/><path d="M347 217 L368 240" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/></g>
      <path d="M40 300 Q30 250 45 210 Q55 250 50 300Z M60 300 Q72 260 58 235 Q52 270 54 300Z" fill="#2f8f5b"/>
    </svg>`;
  /* the emoji on the front of each card */

  Quest.mission({
    id: "m04", n: 4,
    uses: ["art", "circuit"],
    css: `
      svg.office { width: 100%; height: auto; display: block; }
      .office .win { fill: #1b2b3d; transition: fill .8s; }
      .office.lit .win { fill: #ffe46b; filter: drop-shadow(0 0 10px #ffe46b); }
      .office .glass-mag { animation: search 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes search { 50% { transform: translate(-30px, 8px) rotate(-10deg); } }
      .card .front .big { font-size: 64px; line-height: 1.1; }

      .lab { display: grid; grid-template-columns: 180px 1fr; gap: 14px; align-items: start; }
      .tray { display: grid; gap: 8px; }
      .tray-wrap h3, .sorted h3 { margin: 0 0 6px; font-size: 18px; }
      .obj-btn { display: flex; align-items: center; gap: 8px; font: 800 15px var(--font-head); color: var(--text); background: #fff; border: 3px solid #d5e6f2; border-radius: 14px; padding: 6px 10px; cursor: pointer; text-align: left; }
      .obj-btn .e { font-size: 28px; }
      .obj-btn.on { border-color: var(--accent); background: #fff7d6; }
      .obj-btn.done { opacity: .35; cursor: default; }
      .sorter { display: flex; gap: 12px; justify-content: center; margin: 12px 0; flex-wrap: wrap; }
      .sorted { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .sorted .panel { min-height: 90px; }
      .sorted ul { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 6px; }
      .sorted li { background: #f3f9fd; border-radius: 999px; padding: 4px 10px; font-weight: 800; font-size: 15px; animation: sceneIn .4s both; }
      @media (max-width: 760px) { .lab { grid-template-columns: 1fr; } .tray { grid-template-columns: repeat(2, 1fr); } }

      .notebook { width: 100%; border-collapse: collapse; margin-top: 8px; }
      .notebook th { text-align: left; font: 800 15px var(--font-head); color: var(--muted); padding: 6px; }
      .notebook td { padding: 6px; border-top: 1px solid #e3edf5; font-weight: 700; }
      .notebook input { font: 700 16px var(--font-body); border: 2px solid #cfdde8; border-radius: 10px; padding: 6px 8px; width: 100%; }
      .seg { display: inline-flex; border: 2px solid #cfdde8; border-radius: 12px; overflow: hidden; }
      .seg button { border: 0; background: #fff; font-size: 20px; padding: 4px 10px; cursor: pointer; }
      .seg button.on { background: var(--glow); }
      .score { font: 800 18px var(--font-head); margin-top: 10px; }`,
    art: { office },
    badge: {
      color: "#8c5a3c", scene: "office",
      art: `<circle cx="110" cy="108" r="32" fill="rgba(200,240,255,.25)" stroke="#ffe46b" stroke-width="9"/><path d="M133 131 L160 158" stroke="#c98d00" stroke-width="13" stroke-linecap="round"/><text x="110" y="120" text-anchor="middle" font-size="32">⚡</text>`
    },
    scenes: [
      { type: "story", art: "office" },
      { type: "cards", id: "learn", items: [{ id: "conductor" }, { id: "insulator" }, { id: "graphite" }] },
      { type: "widget", id: "lab", widget: "lab" },
      { type: "widget", id: "build", widget: "notebook", label: "label.build", h2: "build.title", next: "btn.mystery" },
      { type: "mystery", opts: [["pretty", "🎨"], ["safe", "🛡️"], ["fast", "🏎️"]], correct: "safe" },
      { type: "draw", stamps: ["pic.bulb", "pic.bulbOff", "pic.battery", "pic.wire"] },
      { type: "badge" }
    ],

    widgets: {
      /* clip each suspect into the test circuit, then sort it: conductor or insulator */
      lab: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const name = k => t(`m04.lab.objects.${k}.name`);
          el.innerHTML = `<div class="lab">
            <div class="tray-wrap"><h3>${t("m04.lab.tray")}</h3><div class="tray">${OBJ.map(o =>
              `<button class="obj-btn" type="button" data-k="${o.k}"><span class="e">${o.icon}</span>${name(o.k)}</button>`).join("")}</div></div>
            <div>
              <div class="sim"><svg></svg></div>
              <div class="sorter">
                <button class="btn" type="button" data-c="1" disabled>${t("m04.lab.sortC")}</button>
                <button class="btn" type="button" data-c="0" disabled>${t("m04.lab.sortI")}</button>
              </div>
              <div class="sorted">
                <div class="panel"><h3>${t("m04.lab.conductors")}</h3><ul data-list="1"></ul></div>
                <div class="panel"><h3>${t("m04.lab.insulators")}</h3><ul data-list="0"></ul></div>
              </div>
            </div></div>`;
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m04.lab.progress", { n: 0 });
          ctx.el.querySelector(".continue-row").prepend(hint);

          const board = new CircuitBoard(el.querySelector("svg"), {
            editable: false,
            parts: [{ id: "B", type: "battery", x: 40, y: 300 }, { id: "G", type: "clips", x: 290, y: 120 }, { id: "L", type: "bulb", x: 570, y: 300 }]
          });
          board.load({ wires: [["B.p", "G.a", true], ["G.b", "L.a", true], ["L.b", "B.n", true]] });

          const tray = el.querySelector(".tray"), sortBtns = [...el.querySelectorAll(".sorter .btn")];
          let current = null; const sorted = new Set();
          tray.addEventListener("click", e => {
            const b = e.target.closest(".obj-btn"); if (!b || b.classList.contains("done")) return;
            current = OBJ.find(o => o.k === b.dataset.k);
            tray.querySelectorAll(".obj-btn").forEach(x => x.classList.toggle("on", x === b));
            board.setObject("G", current); Sfx.snap();
            sortBtns.forEach(x => x.disabled = false);
            const picked = current; // the kid may sort before this fires
            setTimeout(() => { if (current === picked) ctx.say("m04.lab.ask", { name: name(picked.k) }); }, 500);
          });
          sortBtns.forEach(btn => btn.onclick = () => {
            const isC = btn.dataset.c === "1";
            if (!current) { Quest.toast(t("m04.lab.pickFirst")); return; }
            if (isC !== current.c) { Sfx.wrong(); ctx.say("m04.lab.wrong"); return; }
            Sfx.ding(); sorted.add(current.k);
            const li = document.createElement("li"); li.textContent = `${current.icon} ${name(current.k)}`;
            el.querySelector(`[data-list="${btn.dataset.c}"]`).appendChild(li);
            const done = tray.querySelector(`[data-k="${current.k}"]`); done.classList.remove("on"); done.classList.add("done");
            hint.textContent = t("m04.lab.progress", { n: sorted.size });
            sortBtns.forEach(x => x.disabled = true);
            const said = { t: t(`m04.lab.objects.${current.k}.say`), mood: current.k === "graphite" ? "wow" : "happy" };
            current = null;
            if (sorted.size === OBJ.length) { ctx.unlock(); ctx.react("jump"); ctx.say([said, ...t("m04.lab.done")]); }
            else ctx.say(said);
          });
        }
      },

      /* the real-kit tester: a checklist, plus a notebook of guesses and results (unlocks at 4 results) */
      notebook: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const rows = [...t("m04.build.rows"), null];
          const seg = (r, col) => `<span class="seg" data-r="${r}" data-col="${col}"><button type="button" data-v="c" aria-label="${t("m04.lab.sortC")}">⚡</button><button type="button" data-v="i" aria-label="${t("m04.lab.sortI")}">🛑</button></span>`;
          el.innerHTML = `<div class="build-grid">
            <div class="panel"><ul class="checklist"></ul>
              <details class="trouble"><summary>${t("build.trouble")}</summary><ul>${t("build.troubleList").map(x => `<li>${x}</li>`).join("")}</ul></details></div>
            <div class="panel"><h3 style="margin-top:0">${t("m04.build.table")}</h3>
              <table class="notebook"><tr><th>${t("m04.build.object")}</th><th>${t("m04.build.guess")}</th><th>${t("m04.build.result")}</th></tr>${rows.map((name, r) =>
                `<tr><td>${name === null ? `<input type="text" placeholder="${t("m04.build.yourOwn")}">` : name}</td><td>${seg(r, "g")}</td><td>${seg(r, "r")}</td></tr>`).join("")}</table>
              <div class="score"></div></div>
          </div>`;
          Quest.checklist(el.querySelector(".checklist"), t("m04.build.steps"), () => Sfx.ding());
          const skip = document.createElement("button");
          skip.className = "skip"; skip.type = "button"; skip.textContent = t("btn.skipKit");
          skip.onclick = () => { ctx.unlock(); ctx.next(); };
          ctx.el.querySelector(".continue-row").prepend(skip);

          const notes = rows.map(() => ({}));
          let done = false;
          const paint = () => {
            const results = notes.filter(n => n.r).length;
            const right = notes.filter(n => n.r && n.g === n.r).length;
            const guessed = notes.filter(n => n.r && n.g).length;
            el.querySelector(".score").textContent = results < 4 ? t("m04.build.need") : t("m04.build.score", { n: right, m: guessed });
            if (results >= 4 && !done) { done = true; ctx.unlock(); ctx.react("jump"); ctx.say("m04.build.done"); }
          };
          el.querySelector(".notebook").addEventListener("click", e => {
            const b = e.target.closest(".seg button"); if (!b) return;
            const s = b.parentElement; notes[+s.dataset.r][s.dataset.col] = b.dataset.v;
            s.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); Sfx.click(); paint();
          });
          paint();
          return { enter: () => ctx.say([t("m04.build.intro"), t("build.safety")]) };
        }
      }
    }
  });
})();
