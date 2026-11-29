/* Mission 0 · Unpack the Treasure Chest — meet the kit, match the jobs, swear the safety oath. Texts: i18n/<lang>/m00.js */
(function () {
  const { t, Sfx } = Quest;

  /* [key, icon (Art name or emoji), must-have] */
  const PARTS = [
    ["battery", "pic.battery", true], ["socket", "pic.bulb", true], ["switch", "pic.switch", true], ["wires", "pic.wire", true],
    ["screwdriver", "🪛", true], ["buzzer", "📢"], ["motor", "🌬️"], ["led", "🔴"], ["magnets", "🧲"],
    ["compass", "🧭"], ["coil", "🌀"], ["meters", "📟"], ["rods", "🪄"]
  ];
  const CORE = PARTS.filter(p => p[2]).map(p => p[0]);
  const icon = ic => ic.startsWith("pic.") ? Quest.Art.svg(ic) : ic;
  const partName = k => t(`m00.hunt.parts.${k}.name`);
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

  /* the chest lid opens by CSS animation when the story scene shows; ding when it starts */
  document.addEventListener("animationstart", e => { if (e.animationName === "chestLid") Sfx.ding(); });

  const chest = () => `<svg viewBox="0 0 400 300" role="img">
      <rect width="400" height="300" rx="18" fill="#0b2c47"/>
      <path d="M0 240 Q90 215 180 235 T400 228 V300 H0Z" fill="#c9a86a"/>
      <g class="shine"><circle cx="200" cy="150" r="90" fill="#ffe46b" opacity=".25"/>
        <path d="M150 90 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z M250 80 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z M220 120 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fff6b0"/></g>
      <rect x="120" y="160" width="160" height="80" rx="8" fill="#8c5a3c" stroke="#5b3a28" stroke-width="5"/>
      <rect x="120" y="185" width="160" height="10" fill="#f6b90b"/>
      <g class="lid"><path d="M115 160 Q200 100 285 160Z" fill="#a0694a" stroke="#5b3a28" stroke-width="5"/><rect x="190" y="148" width="20" height="18" rx="4" fill="#f6b90b"/></g>
      <rect x="185" y="196" width="30" height="22" rx="4" fill="#f6b90b"/>
      <path d="M40 300 Q30 245 45 205 Q55 250 50 300Z M340 300 Q350 240 332 200 Q322 250 330 300Z" fill="#2f8f5b"/>
    </svg>`;
  const harbour = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="harbour${lit ? " lit" : ""}">
      <rect width="400" height="300" rx="18" fill="#0d3355"/>
      <rect x="40" y="150" width="120" height="70" fill="#5b6470"/><path d="M30 150 L100 110 L170 150Z" fill="#3b4758"/>
      <rect x="60" y="170" width="24" height="20" class="boatlight"/><rect x="116" y="170" width="24" height="20" class="boatlight"/>
      <rect x="0" y="220" width="400" height="80" fill="#0a2740"/>
      <g class="boat"><path d="M230 220 h110 l-16 24 h-78z" fill="#c4577a"/><rect x="282" y="160" width="5" height="60" fill="#8c5a3c"/><path d="M287 165 L330 210 H287Z" fill="#f2f2f2"/><circle class="boatlight" cx="284" cy="156" r="7"/></g>
      <path d="M0 236 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#7cc8ff" stroke-width="3" fill="none" opacity=".5"/>
    </svg>`;

  Quest.mission({
    id: "m00", n: 0,
    uses: ["art"],
    css: `
      .chest .lid { transform-box: fill-box; transform-origin: 50% 100%; }
      .scene.active .chest .lid { animation: chestLid 1s cubic-bezier(.3,1.4,.5,1) 1.2s both; }
      @keyframes chestLid { to { transform: rotate(-24deg) translateY(-10px); } }
      .chest .shine { opacity: 0; }
      .scene.active .chest .shine { animation: chestShine 1s 1.6s both, twinkle 1.6s ease-in-out 2.6s infinite; }
      @keyframes chestShine { to { opacity: 1; } }
      @keyframes twinkle { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
      .harbour .boatlight { fill: #3b4758; transition: fill .8s; }
      .harbour.lit .boatlight { fill: #ffe46b; filter: drop-shadow(0 0 8px #ffe46b); }
      .harbour.lit .boat { animation: rock 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center bottom; }
      @keyframes rock { 50% { transform: rotate(4deg); } }

      .hunt { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
      .tcard { background: #fff; color: var(--text); border-radius: 18px; padding: 12px; border: 4px solid transparent; display: flex; flex-direction: column; gap: 6px; box-shadow: var(--shadow); transition: .2s; }
      .tcard .top { display: flex; align-items: center; gap: 10px; }
      .tcard .ic { width: 64px; height: 50px; display: grid; place-items: center; font-size: 36px; flex: none; }
      .tcard .ic svg { width: 64px; height: 50px; }
      .tcard h3 { margin: 0; font-size: 19px; }
      .tcard .core { font: 800 12px var(--font-head); color: #b36b00; }
      .tcard p { margin: 0; font-size: 15px; font-weight: 600; color: var(--muted); flex: 1; }
      .tcard .row { display: flex; gap: 6px; }
      .tcard .row button { flex: 1; font: 800 14px var(--font-head); border-radius: 12px; border: 3px solid #d5e6f2; background: #f3f9fd; padding: 6px; cursor: pointer; color: var(--text); }
      .tcard.found { border-color: var(--good); background: #ecfbf2; }
      .tcard.found .row button[data-v="found"] { background: var(--good); border-color: #2f9e5f; color: #fff; }
      .tcard.missing { opacity: .55; }
      .tcard.missing .row button[data-v="missing"] { background: #e3e9ee; }

      .job-q { font: 800 clamp(22px, 3.4vw, 30px) var(--font-head); text-align: center; margin: 6px 0 16px; }
      .job-opts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
      .job-opts button { display: flex; flex-direction: column; align-items: center; gap: 6px; background: #fff; border: 4px solid #d5e6f2; border-radius: 18px; padding: 12px 8px; cursor: pointer; font: 800 17px var(--font-head); color: var(--text); }
      .job-opts button:hover { border-color: var(--accent); }
      .job-opts .ic { font-size: 40px; height: 56px; display: grid; place-items: center; }
      .job-opts .ic svg { width: 76px; height: 56px; }
      .job-opts button.wrong { animation: shakeX .4s; border-color: var(--hot); }
      .job-opts button.right { border-color: var(--good); background: #ecfbf2; }
      .job-count { text-align: center; font: 800 15px var(--font-head); color: var(--muted); }
      @media (max-width: 560px) { .job-opts { grid-template-columns: 1fr; } .job-opts button { flex-direction: row; } }

      .oath { display: grid; gap: 12px; }
      .rule { background: #fff; color: var(--text); border-radius: 18px; padding: 14px 16px; border: 4px solid transparent; box-shadow: var(--shadow); }
      .rule .txt { font-size: 19px; font-weight: 700; }
      .rule .whytxt { display: none; margin: 8px 0 0; font-size: 16px; font-weight: 600; color: #0f5132; background: #e7f8ef; border-radius: 12px; padding: 8px 12px; }
      .rule.showwhy .whytxt { display: block; }
      .rule .row { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; }
      .rule .whyb { font: 800 15px var(--font-head); border: 3px solid #d5e6f2; background: #f3f9fd; border-radius: 999px; padding: 6px 14px; cursor: pointer; color: var(--text); }
      .hold { position: relative; overflow: hidden; font: 800 16px var(--font-head); border: 0; border-radius: 999px; padding: 8px 18px; cursor: pointer; background: #fff1c2; color: #6b4300; touch-action: none; user-select: none; -webkit-user-select: none; }
      .hold .bar { position: absolute; inset: 0; width: 0; background: var(--accent); z-index: 0; }
      .hold.go .bar { width: 100%; transition: width .9s linear; }
      .hold span { position: relative; z-index: 1; }
      .rule.sworn { border-color: var(--good); }
      .rule.sworn .hold { background: var(--good); color: #fff; }
      .seal { text-align: center; font-size: 80px; display: none; animation: spinIn 1s cubic-bezier(.2,1.4,.4,1) both; }
      .seal.show { display: block; }`,
    art: { chest, harbour },
    badge: {
      color: "#2f8f5b", scene: "harbour",
      art: `<rect x="80" y="110" width="80" height="44" rx="6" fill="#a0694a"/><path d="M76 110 Q120 70 164 110Z" fill="#c98d5a"/>
        <rect x="80" y="124" width="80" height="7" fill="#ffe46b"/><circle cx="120" cy="92" r="26" fill="#ffe46b" opacity=".35"/>`
    },
    scenes: [
      { type: "story", art: "chest", artClass: "chest" },
      { type: "widget", id: "hunt", widget: "hunt", next: "btn.gotIt" },
      { type: "widget", id: "jobs", widget: "jobs", next: "btn.gotIt" },
      { type: "widget", id: "oath", widget: "oath" },
      { type: "build", next: "btn.mystery", safety: false, trouble: false }, // no safety line, no circuit trouble list (as before)
      { type: "mystery", opts: [["battery", "🔋"], ["same", "🤝"], ["socket", "🔌"]], correct: "socket" },
      { type: "draw", stamps: ["pic.battery", "pic.bulb", "pic.switch", "pic.wire"] },
      { type: "badge" }
    ],

    widgets: {
      /* treasure hunt: mark each part found / not in my kit; all must-haves found unlocks */
      hunt: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="hunt">${PARTS.map(([k, ic, core]) => `<div class="tcard" data-k="${k}">
              <div class="top"><div class="ic">${icon(ic)}</div><div><h3>${partName(k)}</h3>${core ? `<span class="core">${t("m00.hunt.core")}</span>` : ""}</div></div>
              <p>${t(`m00.hunt.parts.${k}.does`)}</p>
              <div class="row"><button type="button" data-v="found">${t("m00.hunt.found")}</button><button type="button" data-v="missing">${t("m00.hunt.missing")}</button></div>
            </div>`).join("")}</div>`;
          const hint = document.createElement("span");
          hint.className = "hint";
          ctx.el.querySelector(".continue-row").prepend(hint);
          const state = {};
          let done = false;
          const paint = () => {
            const n = CORE.filter(k => state[k] === "found").length;
            hint.textContent = t("m00.hunt.progress", { n, m: CORE.length });
            if (n === CORE.length && !done) { done = true; ctx.unlock(); ctx.react("jump"); ctx.say("m00.hunt.done"); }
          };
          el.addEventListener("click", e => {
            const b = e.target.closest("button[data-v]"); if (!b) return;
            const card = b.closest(".tcard"), k = card.dataset.k, v = b.dataset.v;
            state[k] = state[k] === v ? null : v;
            card.classList.toggle("found", state[k] === "found");
            card.classList.toggle("missing", state[k] === "missing");
            if (state[k] === "found") Sfx.pop(); else Sfx.click();
            paint();
          });
          paint();
        }
      },

      /* who does what: pick the part for each job, three choices per job */
      jobs: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="panel"><div class="job-count"></div><div class="job-q"></div><div class="job-opts"></div></div>`;
          const JOBS = t("m00.jobs.list"), opts = el.querySelector(".job-opts");
          let i = 0, done = false;
          const show = () => {
            const job = JOBS[i];
            el.querySelector(".job-count").textContent = t("m00.jobs.q", { n: i + 1, m: JOBS.length });
            el.querySelector(".job-q").innerHTML = job.q;
            const others = shuffle(PARTS.map(p => p[0]).filter(k => k !== job.a)).slice(0, 2);
            opts.innerHTML = shuffle([job.a, ...others]).map(k =>
              `<button type="button" data-k="${k}"><span class="ic">${icon(PARTS.find(p => p[0] === k)[1])}</span>${partName(k)}</button>`).join("");
          };
          opts.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b || done) return;
            if (b.dataset.k === JOBS[i].a) {
              b.classList.add("right"); Sfx.ding(); Quest.toast(t("m00.jobs.right")[i % 6]);
              i++;
              if (i === JOBS.length) { done = true; ctx.unlock(); ctx.react("jump"); ctx.say("m00.jobs.done"); }
              else setTimeout(show, 700);
            } else {
              b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); Sfx.wrong();
              ctx.say("m00.jobs.wrong");
            }
          });
          show();
        }
      },

      /* safety oath: read why, then press and hold to promise each rule */
      oath: {
        mount(el, cfg, ctx) {
          const RULES = t("m00.oath.rules");
          el.innerHTML = `<div class="oath">${RULES.map((r, i) => `<div class="rule" data-i="${i}">
              <div class="txt">${r.rule}</div>
              <div class="whytxt">${r.why}</div>
              <div class="row"><button class="whyb" type="button">${t("m00.oath.why")}</button>
                <button class="hold" type="button"><span class="bar"></span><span class="lbl">${t("m00.oath.hold")}</span></button></div>
            </div>`).join("")}</div><div class="seal" aria-hidden="true">🐙</div>`;
          const sworn = new Set();
          const swear = rule => {
            if (sworn.has(rule.dataset.i)) return;
            sworn.add(rule.dataset.i); rule.classList.add("sworn");
            rule.querySelector(".lbl").textContent = t("m00.oath.promised"); Sfx.ding();
            if (sworn.size === RULES.length) {
              el.querySelector(".seal").classList.add("show"); Sfx.win();
              ctx.unlock(); ctx.say("m00.oath.done");
            }
          };
          el.addEventListener("click", e => { const w = e.target.closest(".whyb"); if (w) { w.closest(".rule").classList.toggle("showwhy"); Sfx.pop(); } });
          el.querySelectorAll(".hold").forEach(h => {
            let timer = null;
            const rule = h.closest(".rule");
            const start = e => { e.preventDefault(); if (sworn.has(rule.dataset.i)) return; h.classList.add("go"); timer = setTimeout(() => swear(rule), 900); };
            const stop = () => { clearTimeout(timer); if (!sworn.has(rule.dataset.i)) h.classList.remove("go"); };
            h.addEventListener("pointerdown", start);
            ["pointerup", "pointerleave", "pointercancel"].forEach(ev => h.addEventListener(ev, stop));
            h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); swear(rule); } });
          });
        }
      }
    }
  });
})();
