/* Mission 14 · The Invisible Tentacles — magnetic fields and poles. Texts: i18n/<lang>/m14.js */
(function () {
  const HEAD = `font-family="Baloo 2, sans-serif" font-weight="800"`;

  /* drawing-pad stamps (140×110) */
  Quest.Art.add({
    "m14.bar": `<rect x="10" y="38" width="60" height="34" rx="4" fill="#3f7fd9"/><rect x="70" y="38" width="60" height="34" rx="4" fill="#e23b3b"/>
      <text x="40" y="63" text-anchor="middle" ${HEAD} font-size="22" fill="#fff">S</text><text x="100" y="63" text-anchor="middle" ${HEAD} font-size="22" fill="#fff">N</text>`,
    "m14.filings": `${[0, 1, 2].map(i => `<path d="M110 ${55 - (i + 1) * 4} C${100 - i * 4} ${20 - i * 16} ${40 + i * 4} ${20 - i * 16} 30 ${55 - (i + 1) * 4} M110 ${55 + (i + 1) * 4} C${100 - i * 4} ${90 + i * 16} ${40 + i * 4} ${90 + i * 16} 30 ${55 + (i + 1) * 4}" fill="none" stroke="#5b6470" stroke-width="2.5" stroke-dasharray="4 5"/>`).join("")}
      <rect x="22" y="47" width="96" height="16" rx="3" fill="#c3cbd3"/>`,
    "m14.compass": `<circle cx="70" cy="55" r="44" fill="#f3f9fd" stroke="#7a8592" stroke-width="5"/><text x="70" y="27" text-anchor="middle" ${HEAD} font-size="15" fill="#1d2b3a">N</text>
      <path d="M70 30 L80 55 H60Z" fill="#e23b3b"/><path d="M70 80 L80 55 H60Z" fill="#9aa3ad"/><circle cx="70" cy="55" r="5" fill="#1d2b3a"/>`
  });

  /* the Magnet Abyss: a deep trench with a giant magnet rock; lit = its field lines glow */
  const abyss = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="abyss${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m14.art.lit" : "m14.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#123a5c" : "#071d30"}"/>
      <path d="M0 0 H70 L110 300 H0Z M400 0 H330 L290 300 H400Z" fill="#05141f" opacity=".7"/>
      <path d="M0 262 Q100 246 200 256 T400 252 V300 H0Z" fill="#6f5a3a"/>
      <g class="lines" fill="none" stroke="#7cf0ff" stroke-width="3" stroke-linecap="round">
        ${[40, 70, 100].map(h => `<path d="M262 170 C262 ${170 - h} 138 ${170 - h} 138 170"/><path d="M262 202 C262 ${202 + h * .5} 138 ${202 + h * .5} 138 202"/>`).join("")}
      </g>
      <rect x="120" y="170" width="80" height="32" rx="6" fill="#3f7fd9"/><rect x="200" y="170" width="80" height="32" rx="6" fill="#e23b3b"/>
      <text x="160" y="194" text-anchor="middle" ${HEAD} font-size="20" fill="#fff">S</text><text x="240" y="194" text-anchor="middle" ${HEAD} font-size="20" fill="#fff">N</text>
      ${lit ? [[80, 120], [320, 110], [200, 70]].map(([x, y]) => `<circle class="spark" cx="${x}" cy="${y}" r="4" fill="#ffe46b"/>`).join("")
            : `<text x="200" y="120" text-anchor="middle" ${HEAD} font-size="26" fill="#ffd166">? ? ?</text>
               <path class="arm" d="M330 300 Q320 250 290 232 Q276 222 282 206" fill="none" stroke="#f6b90b" stroke-width="12" stroke-linecap="round"/>`}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z" fill="#2f8f5b"/>
    </svg>`;

  /* a bar magnet (or a paper clip) for the poles game, its two ends given left → right */
  const POLE = { N: "#e23b3b", S: "#3f7fd9" };
  const bar = (x, left, right) => right === "clip" || left === "clip"
    ? `<path d="M${x + 20} 112 h150 a18 18 0 0 1 0 36 h-130 a12 12 0 0 1 0 -24 h110" fill="none" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/>`
    : `<rect x="${x}" y="100" width="110" height="60" rx="6" fill="${POLE[left]}"/><rect x="${x + 110}" y="100" width="110" height="60" rx="6" fill="${POLE[right]}"/>
       <text x="${x + 55}" y="141" text-anchor="middle" ${HEAD} font-size="30" fill="#fff">${left}</text><text x="${x + 165}" y="141" text-anchor="middle" ${HEAD} font-size="30" fill="#fff">${right}</text>`;
  const other = p => (p === "N" ? "S" : "N");

  Quest.mission({
    id: "m14", n: 14,
    uses: ["art"],
    css: `
      .abyss .lines { opacity: .08; transition: opacity 1s; }
      .abyss.lit .lines { opacity: .9; filter: drop-shadow(0 0 6px #7cf0ff); animation: m14glow 1.6s ease-in-out infinite alternate; }
      @keyframes m14glow { to { opacity: .5; } }
      .abyss .arm { animation: m14tug 1.2s ease-in-out infinite alternate; transform-origin: 330px 300px; }
      @keyframes m14tug { to { transform: rotate(-4deg); } }
      .abyss .spark { animation: m14glow .9s ease-in-out infinite alternate; }
      .m14-goals { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; }
      .m14-goals span { background: rgba(255,255,255,.12); border-radius: 999px; padding: 5px 12px; font-weight: 800; }
      .m14-goals span.ok { background: var(--good); color: var(--bg-deep); }
      .m14-field svg, .m14-poles svg { width: 100%; height: auto; display: block; }
      .m14-field svg { touch-action: none; cursor: crosshair; background: #f3ecd9; border-radius: 14px; }
      .m14-field .tline { fill: none; stroke: #2f8fd8; stroke-width: 3; stroke-linecap: round; opacity: .85; animation: m14draw 1s ease-out both; }
      @keyframes m14draw { from { stroke-dasharray: 0 3000; } to { stroke-dasharray: 3000 0; } }
      .m14-field .filings path { stroke: #3b3f46; stroke-width: 2.2; stroke-linecap: round; animation: m14fall .5s ease-out both; }
      @keyframes m14fall { from { opacity: 0; transform: translateY(-8px); } }
      .m14-field .compass { cursor: grab; }
      .m14-field .needle { transition: transform .25s ease-out; }
      .m14-tools { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
      .m14-tools .ghost.on { background: var(--glow); color: var(--bg-deep); }
      .m14-poles .obj { transition: transform .6s cubic-bezier(.3,1.4,.5,1); }
      .m14-poles .obj.stick { transform: translateX(-118px); }
      .m14-poles .obj.push { transform: translateX(150px); transition-timing-function: cubic-bezier(.2,1.8,.4,1); }
      .m14-poles .tag { opacity: 0; transition: opacity .3s .4s; } .m14-poles .obj.stick ~ .tag.st, .m14-poles .obj.push ~ .tag.pu { opacity: 1; }
      .m14-choices { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 10px; }
      .m14-choices .btn.right { background: var(--good); color: var(--bg-deep); }
      .m14-choices .btn.wrong { opacity: .5; }`,
    art: { abyss },
    badge: {
      color: "#3f7fd9", scene: "abyss",
      art: `<path d="M150 90 C150 40 90 40 90 90 M156 96 C176 20 64 20 84 96" fill="none" stroke="#7cf0ff" stroke-width="4" stroke-linecap="round"/>
        <rect x="70" y="100" width="50" height="30" rx="4" fill="#3f7fd9" stroke="#fff" stroke-width="3"/><rect x="120" y="100" width="50" height="30" rx="4" fill="#e23b3b" stroke="#fff" stroke-width="3"/>
        <text x="95" y="123" text-anchor="middle" ${HEAD} font-size="20" fill="#fff">S</text><text x="145" y="123" text-anchor="middle" ${HEAD} font-size="20" fill="#fff">N</text>`
    },
    scenes: [
      { type: "story", art: "abyss" },
      { type: "widget", id: "field", widget: "field", next: "btn.gotIt" },
      { type: "widget", id: "poles", widget: "poles", next: "btn.letsBuild" },
      { type: "build", safety: false, trouble: "m14.build.troubleList" },
      { type: "mystery", opts: [["two", "🧲"], ["alone", "✂️"], ["none", "🚫"]], correct: "two" },
      { type: "draw", stamps: ["m14.bar", "pic.magnet", "m14.filings", "m14.compass", "pic.arrow"] },
      { type: "badge" }
    ],

    widgets: {
      /* drag a compass around a magnet: every new spot draws the field line through it; then sprinkle iron filings */
      field: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const W = 800, H = 440, NEED = 5;
          const SHAPES = {
            bar: { poles: [[505, 220, 1], [295, 220, -1]], body: [[270, 192, 530, 248]],
              svg: `<rect x="270" y="192" width="130" height="56" rx="6" fill="#3f7fd9"/><rect x="400" y="192" width="130" height="56" rx="6" fill="#e23b3b"/>
                <text x="335" y="230" text-anchor="middle" ${HEAD} font-size="28" fill="#fff">S</text><text x="465" y="230" text-anchor="middle" ${HEAD} font-size="28" fill="#fff">N</text>` },
            u: { poles: [[340, 168, 1], [460, 168, -1]], body: [[305, 150, 375, 300], [425, 150, 495, 300], [305, 300, 495, 395]],
              svg: `<path d="M305 150 V300 A95 95 0 0 0 495 300 V150 H425 V300 A25 25 0 0 1 375 300 V150Z" fill="#8a95a3"/>
                <rect x="305" y="150" width="70" height="40" rx="4" fill="#e23b3b"/><rect x="425" y="150" width="70" height="40" rx="4" fill="#3f7fd9"/>
                <text x="340" y="180" text-anchor="middle" ${HEAD} font-size="26" fill="#fff">N</text><text x="460" y="180" text-anchor="middle" ${HEAD} font-size="26" fill="#fff">S</text>` }
          };
          let shape = SHAPES.bar, kind = "bar", stage = 0, seeds = [], sprinkled = false, last = "";
          const comp = { x: 150, y: 90 };
          const GOALS = ["lines", "filings", "u"];
          el.innerHTML = `<div class="m14-field">
            <div class="m14-goals">${GOALS.map(g => `<span data-g="${g}">${t("m14.field.goals." + g, { n: NEED })}</span>`).join("")}</div>
            <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("m14.field.aria")}">
              <g class="filings"></g><g class="traces"></g><g class="magnet"></g>
              <g class="compass" tabindex="0" role="button" aria-label="${t("m14.field.compassAria")}">
                <circle r="30" fill="#fff" stroke="#7a8592" stroke-width="5"/>
                <g class="needle"><path d="M24 0 L0 -7 V7Z" fill="#e23b3b"/><path d="M-24 0 L0 -7 V7Z" fill="#9aa3ad"/></g><circle r="4" fill="#1d2b3a"/></g>
            </svg>
            <div class="m14-tools">
              <button class="btn small" type="button" data-act="sprinkle" disabled>${t("m14.field.sprinkle")}</button>
              <button class="btn small ghost" type="button" data-act="clear">${t("m14.field.clear")}</button>
              <button class="btn small ghost on" type="button" data-shape="bar">${t("m14.field.bar")}</button>
              <button class="btn small ghost" type="button" data-shape="u" disabled>${t("m14.field.u")}</button>
            </div>
            <p class="sim-help">${t("m14.field.help")}</p></div>`;
          const svg = el.querySelector("svg"), compEl = el.querySelector(".compass"), needle = el.querySelector(".needle");
          const traces = el.querySelector(".traces"), filingsEl = el.querySelector(".filings");
          const sprinkleBtn = el.querySelector('[data-act="sprinkle"]'), uBtn = el.querySelector('[data-shape="u"]');
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m14.field.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const say = key => { if (key === last) return; last = key; ctx.say(key); };

          /* the field of two magnetic poles (N +1, S −1); outside the magnet it runs from N to S */
          const field = (x, y) => {
            let bx = 0, by = 0;
            shape.poles.forEach(([px, py, q]) => {
              const dx = x - px, dy = y - py, r2 = dx * dx + dy * dy + 40, r3 = r2 * Math.sqrt(r2);
              bx += q * dx / r3; by += q * dy / r3;
            });
            return [bx, by];
          };
          const inside = (x, y, m = 0) => shape.body.some(([a, b, c, d]) => x > a - m && x < c + m && y > b - m && y < d + m);
          function trace(x0, y0) {
            const half = dir => {
              const out = []; let x = x0, y = y0;
              for (let i = 0; i < 700; i++) {
                const [bx, by] = field(x, y), m = Math.hypot(bx, by) || 1;
                x += dir * 5 * bx / m; y += dir * 5 * by / m;
                if (x < -40 || x > W + 40 || y < -40 || y > H + 40) break;
                out.push([x, y]);
                if (inside(x, y)) break;
              }
              return out;
            };
            const pts = half(-1).reverse().concat([[x0, y0]], half(1));
            return "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
          }
          function drawFilings() {
            let s = 7, out = "";
            const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
            for (let y = 8; y < H; y += 15) for (let x = 8; x < W; x += 15) {
              const jx = x + rnd() * 10 - 5, jy = y + rnd() * 10 - 5, delay = rnd() * .9;
              if (inside(jx, jy, 3)) continue;
              const [bx, by] = field(jx, jy), m = Math.hypot(bx, by), o = Math.min(.95, m * 9000);
              if (o < .1) continue;
              const ux = bx / m * 5, uy = by / m * 5;
              out += `<path d="M${(jx - ux).toFixed(1)} ${(jy - uy).toFixed(1)}L${(jx + ux).toFixed(1)} ${(jy + uy).toFixed(1)}" opacity="${o.toFixed(2)}" style="animation-delay:${delay.toFixed(2)}s"/>`;
            }
            filingsEl.innerHTML = out;
          }
          function goals() { el.querySelectorAll("[data-g]").forEach((s, i) => s.classList.toggle("ok", i < stage)); }
          function placeCompass(x, y, addLine) {
            comp.x = Math.max(32, Math.min(W - 32, x)); comp.y = Math.max(32, Math.min(H - 32, y));
            const [bx, by] = field(comp.x, comp.y);
            compEl.setAttribute("transform", `translate(${comp.x.toFixed(1)} ${comp.y.toFixed(1)})`);
            needle.style.transform = `rotate(${(Math.atan2(by, bx) * 180 / Math.PI).toFixed(1)}deg)`;
            if (!addLine || inside(comp.x, comp.y, 14) || seeds.length >= 16) return;
            if (seeds.some(([sx, sy]) => Math.hypot(sx - comp.x, sy - comp.y) < 60)) return;
            seeds.push([comp.x, comp.y]);
            const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
            p.setAttribute("class", "tline"); p.setAttribute("d", trace(comp.x, comp.y));
            traces.appendChild(p);
            Quest.Sfx.tone(440 + seeds.length * 40, .08, "sine", .05);
            if (seeds.length === 1 && stage === 0) say("m14.field.first");
            if (seeds.length >= NEED && stage === 0) {
              stage = 1; goals(); Sfx.ding(); sprinkleBtn.disabled = false; ctx.react("jump");
              say("m14.field.found");
            }
            if (kind === "u" && seeds.length >= 3 && stage === 2) finish();
          }
          function finish() {
            stage = 3; goals(); hint.textContent = "★"; ctx.unlock(); Sfx.win();
            last = ""; ctx.say([].concat(t("m14.field.uDone"), t("m14.field.done")));
          }
          const toSvg = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); };
          let dragging = false;
          svg.addEventListener("pointerdown", e => { e.preventDefault(); dragging = true; try { svg.setPointerCapture(e.pointerId); } catch (_) { /* synthetic pointer */ } const p = toSvg(e); placeCompass(p.x, p.y, true); });
          svg.addEventListener("pointermove", e => { if (!dragging) return; const p = toSvg(e); placeCompass(p.x, p.y, true); });
          ["pointerup", "pointercancel"].forEach(ev => svg.addEventListener(ev, () => { dragging = false; }));
          compEl.addEventListener("keydown", e => {
            const d = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[e.key];
            if (d) { e.preventDefault(); placeCompass(comp.x + d[0], comp.y + d[1], true); }
          });
          function setShape(k) {
            kind = k; shape = SHAPES[k];
            el.querySelector(".magnet").innerHTML = shape.svg;
            el.querySelectorAll("[data-shape]").forEach(b => b.classList.toggle("on", b.dataset.shape === k));
            seeds = []; traces.innerHTML = ""; filingsEl.innerHTML = ""; sprinkled = false;
            placeCompass(150, 90, false);
          }
          el.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return;
            if (b.dataset.shape && b.dataset.shape !== kind) {
              Sfx.snap(); setShape(b.dataset.shape);
              if (b.dataset.shape === "u" && stage === 2) say("m14.field.uIntro");
            } else if (b.dataset.act === "clear") {
              Sfx.click(); seeds = []; traces.innerHTML = ""; filingsEl.innerHTML = ""; sprinkled = false;
            } else if (b.dataset.act === "sprinkle" && !sprinkled) {
              sprinkled = true; drawFilings();
              [0, .1, .2, .3].forEach(w => Sfx.tone(1800 + Math.random() * 600, .05, "triangle", .03, w));
              if (stage === 1) { stage = 2; goals(); uBtn.disabled = false; last = ""; ctx.say(t("m14.field.filings")); }
              else if (stage === 2 && kind === "u") finish();
            }
          });
          setShape("bar");
          return { enter() { ctx.say("m14.field.intro"); } };
        }
      },

      /* the poles game: will these two ends stick together or push apart? */
      poles: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const ROUNDS = [["N", "S"], ["N", "N"], ["S", "S"], ["N", "clip"], ["S", "N"], ["S", "clip"]];
          let i = 0, score = 0, answered = false;
          el.innerHTML = `<div class="m14-poles">
            <div class="panel"><svg viewBox="0 40 800 170" role="img" aria-label="${t("m14.poles.aria")}"></svg></div>
            <div class="m14-choices">
              <button class="btn" type="button" data-pick="stick">${t("m14.poles.stick")}</button>
              <button class="btn" type="button" data-pick="push">${t("m14.poles.push")}</button>
              <button class="btn" type="button" data-act="more" hidden>${t("m14.poles.more")}</button>
            </div></div>`;
          const svg = el.querySelector("svg"), more = el.querySelector('[data-act="more"]');
          const picks = [...el.querySelectorAll("[data-pick]")];
          const hint = document.createElement("span");
          hint.className = "hint";
          ctx.el.querySelector(".continue-row").prepend(hint);
          const kindOf = ([a, b]) => (b === "clip" ? "clip" : a === b ? "same" : "opposite");
          function draw() {
            const [a, b] = ROUNDS[i];
            hint.textContent = t("m14.poles.round", { n: i + 1, m: ROUNDS.length, s: score });
            svg.innerHTML = `<g>${bar(90, other(a), a)}</g>
              <g class="obj">${b === "clip" ? bar(410, "clip") : bar(430, b, other(b))}</g>
              <text class="tag st" x="400" y="70" text-anchor="middle" ${HEAD} font-size="34" fill="#2f9e5b">CLACK!</text>
              <text class="tag pu" x="560" y="70" text-anchor="middle" ${HEAD} font-size="34" fill="#e2553b">BOING!</text>`;
            picks.forEach(p => { p.hidden = false; p.disabled = false; p.classList.remove("right", "wrong"); });
            more.hidden = true; answered = false;
          }
          el.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return;
            if (b.dataset.pick && !answered) {
              answered = true;
              const k = kindOf(ROUNDS[i]), truth = k === "same" ? "push" : "stick", ok = b.dataset.pick === truth;
              if (ok) score++;
              picks.forEach(p => { p.disabled = true; p.classList.add(p.dataset.pick === truth ? "right" : "wrong"); });
              const obj = svg.querySelector(".obj");
              setTimeout(() => {
                obj.classList.add(truth);
                if (truth === "stick") Sfx.snap(); else Sfx.tone(220, .25, "sine", .08);
              }, 150);
              hint.textContent = t("m14.poles.round", { n: i + 1, m: ROUNDS.length, s: score });
              const lines = [t(ok ? "m14.poles.yes" : "m14.poles.no"), t("m14.poles.why." + k)];
              if (i === ROUNDS.length - 1) {
                ctx.unlock(); ctx.react("jump"); Sfx.win();
                ctx.say(lines.concat(t("m14.poles.done")));
              } else {
                ctx.say(lines); more.hidden = false;
              }
            } else if (b.dataset.act === "more") { Sfx.click(); i++; draw(); }
          });
          draw();
          return { enter() { ctx.say("m14.poles.intro"); } };
        }
      }
    }
  });
})();
