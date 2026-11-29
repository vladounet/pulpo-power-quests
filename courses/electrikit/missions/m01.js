/* Mission 1 · The Hair-Raising Rod — static electricity, the charge rules, a static lab. Texts: i18n/<lang>/m01.js */
(function () {
  const { t, Sfx } = Quest;

  /* a round + or − charge */
  const sign = (s, x, y, cls = "") => `<g class="chg ${cls}"><circle cx="${x}" cy="${y}" r="11" fill="${s === "+" ? "#e23b3b" : "#3f7fd9"}"/>
      <path d="${s === "+" ? `M${x - 6} ${y} H${x + 6} M${x} ${y - 6} V${y + 6}` : `M${x - 6} ${y} H${x + 6}`}" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>`;

  const station = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="station${lit ? " lit" : ""}">
      <rect width="400" height="300" rx="18" fill="#0b2c47"/>
      <path class="bolt" d="M300 10 L270 80 H295 L262 150 L330 60 H302 L325 10Z" fill="#fff6b0"/>
      <path d="M0 250 Q90 230 180 246 T400 240 V300 H0Z" fill="#c9a86a"/>
      <path d="M150 250 L170 110 H230 L250 250Z" fill="#dfe7ee"/>
      <rect x="160" y="90" width="80" height="24" rx="4" fill="#5b6470"/>
      <rect x="182" y="140" width="36" height="26" rx="4" class="win"/><rect x="180" y="190" width="40" height="30" rx="4" class="win"/>
      <line x1="200" y1="90" x2="200" y2="50" stroke="#9aa3ad" stroke-width="4"/>
      <g class="cups"><line x1="178" y1="50" x2="222" y2="50" stroke="#9aa3ad" stroke-width="3"/><line x1="200" y1="28" x2="200" y2="72" stroke="#9aa3ad" stroke-width="3"/>
        <circle cx="178" cy="50" r="6" fill="#ff7a59"/><circle cx="222" cy="50" r="6" fill="#ff7a59"/><circle cx="200" cy="28" r="6" fill="#ff7a59"/><circle cx="200" cy="72" r="6" fill="#ff7a59"/></g>
      <path d="M40 300 Q30 250 45 210 Q55 250 50 300Z M350 300 Q360 245 342 210 Q334 255 340 300Z" fill="#2f8f5b"/>
    </svg>`;

  Quest.mission({
    id: "m01", n: 1,
    uses: ["art"],
    css: `
      .station .win { fill: #1b2b3d; transition: fill .8s; }
      .station.lit .win { fill: #ffe46b; filter: drop-shadow(0 0 8px #ffe46b); }
      .station .bolt { animation: flash 2.6s infinite; }
      .station.lit .bolt { display: none; }
      @keyframes flash { 0%, 80%, 100% { opacity: 0; } 82%, 88% { opacity: 1; } 85% { opacity: .2; } }
      .station.lit .cups { animation: spin 1.5s linear infinite; transform-box: fill-box; transform-origin: center; }
      @keyframes spin { to { transform: rotate(360deg); } }

      .viz { max-width: 640px; margin: 0 auto; }
      .viz svg { width: 100%; height: auto; display: block; }
      .chg { transition: transform .7s cubic-bezier(.3,1.3,.5,1); }
      .rodg.rubbing { animation: rubX .25s ease-in-out 2; }
      @keyframes rubX { 25% { transform: translateX(-18px); } 75% { transform: translateX(18px); } }
      .rub-row { display: flex; gap: 14px; align-items: center; justify-content: center; margin-top: 12px; }
      .rub-row .count { font: 800 18px var(--font-head); color: var(--muted); }

      .swing { transition: transform .9s cubic-bezier(.3,1.5,.5,1); transform-box: view-box; }
      .rule-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 10px; }
      .round { text-align: center; font: 800 15px var(--font-head); color: var(--muted); }

      .lab-wrap { background: #fff; border-radius: var(--radius); box-shadow: var(--shadow); overflow: hidden; }
      .lab-wrap canvas { width: 100%; height: auto; display: block; touch-action: none; cursor: grab; }
      .lab-wrap canvas:active { cursor: grabbing; }
      .lab-hud { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: 10px; font: 800 18px var(--font-head); }`,
    art: { station },
    badge: {
      color: "#3f7fd9", scene: "station",
      art: `<path d="M132 62 L100 122 H124 L104 176 L150 106 H126 L146 62Z" fill="#ffe46b" stroke="#fff6b0" stroke-width="3"/>`
    },
    scenes: [
      { type: "story", art: "station", artClass: "station" },
      { type: "widget", id: "charges", widget: "charges", next: "btn.gotIt" },
      { type: "widget", id: "rules", widget: "rules", next: "btn.letsBuild" },
      { type: "widget", id: "lab", widget: "lab" },
      { type: "build", safety: false, trouble: false }, // no safety line, no circuit trouble list (as before)
      { type: "mystery", opts: [["water", "💧"], ["cold", "🥶"], ["clouds", "☁️"]], correct: "water" },
      { type: "draw", stamps: ["pic.rod", "pic.plus", "pic.minus", "pic.arrow"] },
      { type: "badge" }
    ],

    widgets: {
      /* tap Rub! six times: one − charge jumps from the wool to the rod each time */
      charges: {
        mount(el, cfg, ctx) {
          const RUBS = 6, rodX = i => 175 + i * 50;
          let svg = `<svg viewBox="0 0 600 300" role="img" font-family="Baloo 2, sans-serif" font-weight="800">
            <g class="rodg"><rect x="140" y="38" width="320" height="44" rx="22" fill="#2d3540"/>`;
          for (let i = 0; i < 6; i++) svg += sign("+", rodX(i), 60) + sign("−", rodX(i) + 20, 60);
          svg += `<text x="300" y="28" text-anchor="middle" fill="#5b6b7c" font-size="16">${t("m01.charges.rod")}</text></g>
            <g>${Array.from({ length: 9 }, (_, i) => `<circle cx="${165 + i * 34}" cy="${222 + (i % 2) * 10}" r="34" fill="#f3e6c8"/>`).join("")}
            <text x="300" y="295" text-anchor="middle" fill="#5b6b7c" font-size="16">${t("m01.charges.wool")}</text>`;
          for (let i = 0; i < 6; i++) svg += sign("+", 190 + i * 44, 210);
          for (let i = 0; i < 6; i++) svg += sign("−", 200 + i * 44, 244, "mover");
          svg += `</g></svg>`;
          el.innerHTML = `<div class="panel viz">${svg}</div>
            <div class="rub-row"><button class="btn" type="button">${t("m01.charges.rub")}</button><span class="count hint"></span></div>`;
          const rod = el.querySelector(".rodg"), movers = [...el.querySelectorAll(".mover")], count = el.querySelector(".count");
          let rubs = 0;
          count.textContent = t("m01.charges.rubs", { n: 0 });
          el.querySelector(".rub-row .btn").onclick = () => {
            rod.classList.remove("rubbing"); void rod.getBoundingClientRect(); rod.classList.add("rubbing");
            Sfx.snap();
            if (rubs < RUBS) {
              const fromX = 200 + rubs * 44, fromY = 244, toX = rodX(rubs) + 10, toY = 96;
              movers[rubs].setAttribute("transform", `translate(${toX - fromX} ${toY - fromY})`);
            }
            rubs++;
            count.textContent = t("m01.charges.rubs", { n: rubs });
            if (rubs === RUBS) { Sfx.ding(); ctx.unlock(); setTimeout(() => ctx.say("m01.charges.done"), 600); }
          };
        }
      },

      /* three rounds: do the two hanging balls attract or repel? */
      rules: {
        mount(el, cfg, ctx) {
          const ROUNDS = [[["−", "+"], "attract"], [["−", "−"], "repel"], [["+", "+"], "repel"]];
          el.innerHTML = `<div class="panel viz"><div class="round"></div><div class="balls"></div>
            <div class="rule-btns">
              <button class="btn" type="button" data-ans="attract">${t("m01.rules.attract")}</button>
              <button class="btn" type="button" data-ans="repel">${t("m01.rules.repel")}</button>
            </div></div>`;
          const btns = [...el.querySelectorAll("[data-ans]")];
          const ball = (x, s) => `<g class="swing" style="transform-origin:${x}px 18px"><line x1="${x}" y1="18" x2="${x}" y2="210" stroke="#5b6b7c" stroke-width="3"/><circle cx="${x}" cy="236" r="30" fill="#e9eff4" stroke="#b7c2cc" stroke-width="3"/>${sign(s, x, 236)}</g>`;
          let round = 0, done = false;
          const show = () => {
            const [[a, b]] = ROUNDS[round];
            el.querySelector(".round").textContent = t("m01.rules.round", { n: round + 1, m: ROUNDS.length });
            el.querySelector(".balls").innerHTML = `<svg viewBox="0 0 600 300" role="img">
              <line x1="120" y1="18" x2="480" y2="18" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>${ball(250, a)}${ball(350, b)}</svg>`;
          };
          el.querySelector(".rule-btns").addEventListener("click", e => {
            const b = e.target.closest("[data-ans]"); if (!b || done || b.disabled) return;
            const ans = ROUNDS[round][1];
            if (b.dataset.ans !== ans) { Sfx.wrong(); ctx.say("m01.rules.wrong"); return; }
            const ang = ans === "attract" ? 7 : -16, [A, B] = el.querySelectorAll(".swing");
            A.style.transform = `rotate(${-ang}deg)`;
            B.style.transform = `rotate(${ang}deg)`;
            Sfx.ding();
            const fb = { t: t("m01.rules.feedback")[round], mood: "wow" };
            round++;
            btns.forEach(x => x.disabled = true);
            if (round === ROUNDS.length) { done = true; ctx.unlock(); ctx.say([fb, ...t("m01.rules.done")]); }
            else {
              ctx.say(fb);
              setTimeout(() => { show(); btns.forEach(x => x.disabled = false); }, 2200);
            }
          });
          show();
        }
      },

      /* the static lab: drag the rod over the wool to charge it, then pick up 10 paper bits */
      lab: {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="lab-wrap"><canvas width="900" height="520"></canvas></div>
            <div class="lab-hud"><span class="picked"></span><span class="hint">${t("m01.lab.tip")}</span></div>`;
          const cv = el.querySelector("canvas"), g = cv.getContext("2d"), pickedEl = el.querySelector(".picked");
          const W = cv.width, H = cv.height, TABLE = 488, HALF = 120, GOAL = 10;
          const WOOL = { x: 40, y: 360, w: 280, h: 120 };
          const rod = { x: 470, y: 130 };
          let charge = 0, dragging = false, last = null, picked = 0, saidFirst = false, done = false, lastWeak = 0, raf = null;
          const bits = Array.from({ length: 22 }, () => ({
            x: 560 + Math.random() * 300, y: TABLE - 3, vx: 0, vy: 0, r: Math.random() * Math.PI,
            w: 10 + Math.random() * 8, h: 7 + Math.random() * 5, c: ["#ffffff", "#ffe9a8", "#cfe8ff", "#ffd1dc"][(Math.random() * 4) | 0], stuck: null
          }));
          const paintPicked = () => pickedEl.textContent = t("m01.lab.picked", { n: Math.min(picked, GOAL), m: GOAL });
          paintPicked();

          const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
          cv.addEventListener("pointerdown", e => { e.preventDefault(); dragging = true; cv.setPointerCapture(e.pointerId); last = pos(e); rod.x = last.x; rod.y = last.y; });
          cv.addEventListener("pointermove", e => {
            if (!dragging) return;
            const p = pos(e);
            const overWool = rod.y > WOOL.y - 20 && rod.y < WOOL.y + WOOL.h && rod.x - HALF < WOOL.x + WOOL.w && rod.x + HALF > WOOL.x;
            if (overWool) { const was = charge; charge = Math.min(1, charge + Math.abs(p.x - last.x) * 0.0028 + Math.abs(p.y - last.y) * 0.001); if ((was * 10 | 0) !== (charge * 10 | 0)) Sfx.click(); }
            rod.x = Math.max(HALF, Math.min(W - HALF, p.x)); rod.y = Math.max(30, Math.min(TABLE - 14, p.y)); last = p;
          });
          ["pointerup", "pointercancel"].forEach(ev => cv.addEventListener(ev, () => dragging = false));

          function step() {
            charge *= 0.9993;
            bits.forEach(b => {
              if (b.stuck !== null) { b.x = rod.x + b.stuck; b.y = rod.y + 16; return; }
              const cx = Math.max(rod.x - HALF, Math.min(rod.x + HALF, b.x)), cy = rod.y + 11;
              const dx = cx - b.x, dy = cy - b.y, d = Math.hypot(dx, dy) || 1;
              const reach = 40 + 230 * charge;
              if (charge > 0.08 && d < reach) {
                const f = 1.6 * charge * (1 - d / reach) + 0.25;
                b.vx += dx / d * f; b.vy += dy / d * f;
              } else if (charge <= 0.08 && d < 120 && !done && performance.now() - lastWeak > 6000) {
                lastWeak = performance.now(); ctx.say("m01.lab.weak");
              }
              b.vy += 0.45; b.vx *= 0.9; b.vy *= 0.94; b.x += b.vx; b.y += b.vy; b.r += b.vx * 0.05;
              if (b.y > TABLE - 3) { b.y = TABLE - 3; b.vy = 0; b.vx *= 0.6; }
              if (d < 18 && charge > 0.08) {
                b.stuck = Math.max(-HALF + 6, Math.min(HALF - 6, b.x - rod.x)); charge = Math.max(0.1, charge - 0.025);
                picked++; paintPicked(); Sfx.pop();
                if (!saidFirst) { saidFirst = true; ctx.say("m01.lab.first"); }
                if (picked >= GOAL && !done) { done = true; ctx.unlock(); ctx.react("jump"); Sfx.win(); ctx.say("m01.lab.done"); }
              }
            });
          }
          function draw() {
            g.clearRect(0, 0, W, H);
            g.fillStyle = "#eef6fc"; g.fillRect(0, 0, W, H);
            g.fillStyle = "#c9a86a"; g.fillRect(0, TABLE, W, H - TABLE);
            // wool
            g.fillStyle = "#f3e6c8";
            for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { g.beginPath(); g.arc(WOOL.x + 30 + i * 32, WOOL.y + 40 + j * 46, 34, 0, 7); g.fill(); }
            g.fillStyle = "#8a6d3b"; g.font = "800 20px 'Baloo 2', sans-serif"; g.textAlign = "center";
            g.fillText(t("m01.art.wool"), WOOL.x + WOOL.w / 2, WOOL.y - 10);
            g.fillStyle = "#5b6b7c"; g.fillText(t("m01.art.paper"), 710, TABLE - 40);
            // paper bits
            bits.forEach(b => { g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.fillStyle = b.c; g.strokeStyle = "#b7c2cc"; g.lineWidth = 1.5; g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); g.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h); g.restore(); });
            // field glow
            if (charge > 0.08) { const grd = g.createRadialGradient(rod.x, rod.y, 10, rod.x, rod.y, 60 + 230 * charge); grd.addColorStop(0, `rgba(63,127,217,${.25 * charge})`); grd.addColorStop(1, "rgba(63,127,217,0)"); g.fillStyle = grd; g.beginPath(); g.arc(rod.x, rod.y, 60 + 230 * charge, 0, 7); g.fill(); }
            // rod with its − charges
            g.fillStyle = "#2d3540"; g.beginPath(); g.roundRect(rod.x - HALF, rod.y - 11, HALF * 2, 22, 11); g.fill();
            const n = Math.round(charge * 10);
            for (let i = 0; i < n; i++) { const x = rod.x - HALF + 14 + i * ((HALF * 2 - 28) / 9); g.fillStyle = "#3f7fd9"; g.beginPath(); g.arc(x, rod.y, 8, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 4, rod.y); g.lineTo(x + 4, rod.y); g.stroke(); }
            if (!dragging && charge < .05 && picked === 0) { g.fillStyle = "#ff7a59"; g.font = "800 18px 'Baloo 2', sans-serif"; g.fillText(t("m01.art.rub"), rod.x, rod.y - 24); }
            // charge meter
            g.fillStyle = "#1d2b3a"; g.textAlign = "left"; g.font = "800 18px 'Baloo 2', sans-serif"; g.fillText(t("m01.lab.charge"), 20, 32);
            g.fillStyle = "#dfe7ee"; g.fillRect(110, 18, 220, 18); g.fillStyle = "#3f7fd9"; g.fillRect(110, 18, 220 * charge, 18);
          }
          const loop = () => { step(); draw(); raf = requestAnimationFrame(loop); };
          return {
            enter() { if (!raf) loop(); ctx.say("m01.lab.intro"); },
            leave() { cancelAnimationFrame(raf); raf = null; }
          };
        }
      }
    }
  });
})();
