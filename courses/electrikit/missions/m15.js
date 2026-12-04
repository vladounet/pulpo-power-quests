/* Mission 15 · Never Get Lost — the compass; make one with a magnetised needle. Texts: i18n/<lang>/m15.js */
(function () {
  const HEAD = `font-family="Baloo 2, sans-serif" font-weight="800"`;
  const NORTH = -90; // screen angle (degrees) of north: straight up

  /* drawings for the cards and the drawing pad (140×110) */
  Quest.Art.add({
    "m15.compass": `<circle cx="70" cy="55" r="44" fill="#f3f9fd" stroke="#7a8592" stroke-width="5"/><text x="70" y="27" text-anchor="middle" ${HEAD} font-size="15" fill="#1d2b3a">N</text>
      <path d="M70 30 L80 55 H60Z" fill="#e23b3b"/><path d="M70 80 L80 55 H60Z" fill="#9aa3ad"/><circle cx="70" cy="55" r="5" fill="#1d2b3a"/>`,
    "m15.earth": `<path d="M70 10 C130 10 130 100 70 100 M70 10 C10 10 10 100 70 100 M70 4 C150 0 150 110 70 106 M70 4 C-10 0 -10 110 70 106" fill="none" stroke="#7cf0ff" stroke-width="2.5" stroke-dasharray="5 4"/>
      <circle cx="70" cy="55" r="34" fill="#3f8fd9"/><path d="M50 40 q10 -10 20 0 q4 10 -6 14 q-12 2 -14 -14z M76 62 q12 -6 16 6 q-4 12 -14 8z" fill="#5fbf6a"/>
      <rect x="64" y="22" width="12" height="33" fill="#e23b3b" opacity=".85"/><rect x="64" y="55" width="12" height="33" fill="#3f7fd9" opacity=".85"/>`,
    "m15.poles": `<circle cx="70" cy="70" r="44" fill="#3f8fd9"/><ellipse cx="70" cy="36" rx="30" ry="9" fill="#eef7ff"/>
      <path d="M70 6 V34" stroke="#1d2b3a" stroke-width="3"/><path d="M70 4 l4 8 h-8z" fill="#1d2b3a"/>
      <circle cx="88" cy="40" r="6" fill="#e23b3b" stroke="#fff" stroke-width="2"/><path d="M88 40 L70 34" stroke="#ffe46b" stroke-width="2" stroke-dasharray="3 3"/>`,
    "m15.rose": `<path d="M70 4 L80 45 L70 55 L60 45Z" fill="#e23b3b"/><path d="M70 106 L80 65 L70 55 L60 65Z" fill="#1d2b3a"/>
      <path d="M126 55 L85 65 L70 55 L85 45Z M14 55 L55 45 L70 55 L55 65Z" fill="#5b6470"/><circle cx="70" cy="55" r="5" fill="#fff"/>
      <text x="92" y="22" ${HEAD} font-size="16" fill="#e23b3b">N</text>`,
    "m15.chest": `<rect x="30" y="50" width="80" height="46" rx="6" fill="#a4652c" stroke="#6e3f17" stroke-width="4"/><path d="M28 52 Q70 10 112 52Z" fill="#c07a36" stroke="#6e3f17" stroke-width="4"/>
      <rect x="62" y="56" width="16" height="18" rx="3" fill="#ffd23a"/><path d="M30 74 H110" stroke="#6e3f17" stroke-width="4"/>`,
    "m15.x": `<path d="M40 25 L100 85 M100 25 L40 85" stroke="#e23b3b" stroke-width="14" stroke-linecap="round"/>`
  });

  /* the Compass Square: dark = Pulpo's lost, looping trail; lit = a glowing compass rose on the sea floor */
  const square = ({ lit } = {}) => `<svg viewBox="0 0 400 300" role="img" class="csquare${lit ? " lit" : ""}" aria-label="${Quest.t(lit ? "m15.art.lit" : "m15.art.dark")}">
      <rect width="400" height="300" rx="18" fill="${lit ? "#123a5c" : "#071d30"}"/>
      <ellipse cx="200" cy="200" rx="170" ry="80" fill="#6f5a3a"/>
      <g class="rose" transform="translate(200 200) scale(1 .45)">
        <path d="M0 -150 L22 -22 L0 0 L-22 -22Z" fill="#e23b3b"/><path d="M0 150 L22 22 L0 0 L-22 22Z" fill="#c3cbd3"/>
        <path d="M150 0 L22 22 L0 0 L22 -22Z M-150 0 L-22 -22 L0 0 L-22 22Z" fill="#c3cbd3"/>
      </g>
      ${[["N", 200, 112], ["E", 360, 205], ["S", 200, 292], ["W", 40, 205]].map(([l, x, y]) => `<text class="lamp" x="${x}" y="${y}" text-anchor="middle" ${HEAD} font-size="22">${Quest.t("m15.map.letters." + l)}</text>`).join("")}
      ${lit ? "" : `<path d="M90 240 C40 200 120 150 160 190 S 260 250 230 170 S 120 120 170 100" fill="none" stroke="#f6b90b" stroke-width="4" stroke-dasharray="6 8"/>
        <text x="300" y="90" ${HEAD} font-size="34" fill="#ffd166">?</text><text x="80" y="110" ${HEAD} font-size="26" fill="#ffd166">?</text>`}
      <path d="M30 300 Q22 250 36 215 Q46 252 40 300Z M360 300 Q370 245 352 210 Q344 255 350 300Z" fill="#2f8f5b"/>
    </svg>`;

  /* a little spring physics for a needle that swings, overshoots and settles */
  function swinger(apply, onSettle) {
    let a = 0, w = 0, target = NORTH, strength = 0, raf = null;
    const step = () => {
      for (let k = 0; k < 2; k++) {
        const d = ((a - target + 540) % 360) - 180;
        w += (-strength * Math.sin(d * Math.PI / 180) * 6 - w * .035);
        a += w * .05;
      }
      apply(a);
      const d = ((a - target + 540) % 360) - 180;
      if (strength && Math.abs(w) < .2 && Math.abs(d) < .4) { raf = null; if (onSettle) onSettle(); return; }
      raf = requestAnimationFrame(step);
    };
    return {
      get angle() { return a; },
      set(v) { a = v; apply(a); },
      go(t, s = 1) { target = t; strength = s; if (!raf) raf = requestAnimationFrame(step); },
      stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    };
  }

  Quest.mission({
    id: "m15", n: 15,
    uses: ["art"],
    css: `
      .csquare .lamp { fill: #3b4758; }
      .csquare .rose { opacity: .35; }
      .csquare.lit .rose { opacity: 1; filter: drop-shadow(0 0 8px #ffe46b); }
      .csquare.lit .lamp { fill: #ffe46b; filter: drop-shadow(0 0 6px #ffe46b); animation: m15blink 1.4s ease-in-out infinite alternate; }
      @keyframes m15blink { to { opacity: .55; } }
      .m15-lab svg, .m15-map svg { width: 100%; height: auto; display: block; }
      .m15-map svg { max-width: 400px; margin: 0 auto; }
      .m15-lab svg { touch-action: none; background: #f3ecd9; border-radius: 14px; }
      .m15-lab .mag { cursor: grab; }
      .m15-lab .needle-glow { transition: opacity .4s; }
      .m15-lab .bowl { transition: transform 1s ease-in-out; transform-box: view-box; transform-origin: 400px 210px; }
      .m15-tools { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; align-items: center; }
      .m15-map { display: grid; grid-template-columns: 1fr 230px; gap: 16px; align-items: center; }
      @media (max-width: 760px) { .m15-map { grid-template-columns: 1fr; } }
      .m15-map .clue { font: 800 20px var(--font-head); background: #fff8e1; color: #6b4300; border-radius: 14px; padding: 10px 14px; margin: 0 0 10px; text-align: center; }
      .m15-pad { display: grid; grid-template-columns: repeat(3, 64px); grid-template-rows: repeat(3, 64px); gap: 6px; justify-content: center; }
      .m15-pad button { font: 800 22px var(--font-head); border-radius: 16px; border: 0; cursor: pointer; background: #fff; color: var(--text); }
      .m15-pad button[data-d="N"] { grid-area: 1 / 2; background: #ffd9d4; color: #c0392b; } .m15-pad button[data-d="W"] { grid-area: 2 / 1; }
      .m15-pad button[data-d="E"] { grid-area: 2 / 3; } .m15-pad button[data-d="S"] { grid-area: 3 / 2; }
      .m15-pad .mid { grid-area: 2 / 2; display: flex; align-items: center; justify-content: center; }
      .m15-pad .mid svg { width: 60px; height: 60px; }
      .m15-map .pulpo { transition: transform .35s ease-out; }
      .m15-map .bonk { animation: m15bonk .3s; } @keyframes m15bonk { 30% { transform: translateX(-6px); } 70% { transform: translateX(6px); } }`,
    art: { square },
    badge: {
      color: "#d9822b", scene: "square",
      art: `<circle cx="120" cy="100" r="50" fill="#f3f9fd" stroke="#fff" stroke-width="4"/><path d="M120 56 L132 100 H108Z" fill="#e23b3b"/><path d="M120 144 L132 100 H108Z" fill="#9aa3ad"/>
        <circle cx="120" cy="100" r="6" fill="#1d2b3a"/>`
    },
    scenes: [
      { type: "story", art: "square" },
      { type: "cards", key: "m15.secret", items: [{ id: "needle", art: "m15.compass" }, { id: "earth", art: "m15.earth" }, { id: "north", art: "m15.poles" }] },
      { type: "widget", id: "lab", widget: "needlelab", next: "btn.gotIt" },
      { type: "widget", id: "map", widget: "treasure", next: "btn.letsBuild" },
      { type: "build", safety: false, trouble: "m15.build.troubleList" },
      { type: "mystery", opts: [["north", "⬆️"], ["magnet", "🧲"], ["spin", "🌀"]], correct: "magnet" },
      { type: "draw", stamps: ["m15.rose", "m15.chest", "m15.x", "m15.compass", "pic.arrow"] },
      { type: "badge" }
    ],

    widgets: {
      /* stroke a needle with a magnet (always the same way), float it on a cork, watch it find north */
      needlelab: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const NEED = 10, Y = 230, EYE = 200, TIP = 600;
          let strokes = 0, stage = "stroke", turns = 0, armed = null, last = "";
          el.innerHTML = `<div class="m15-lab">
            <svg viewBox="0 0 800 420" role="img" aria-label="${t("m15.lab.aria")}">
              <g class="bench">
                <rect x="40" y="40" width="300" height="26" rx="13" fill="#d8cdb4"/><rect class="meter" x="40" y="40" width="0" height="26" rx="13" fill="#e23b3b"/>
                <text class="mtext" x="360" y="60" ${HEAD} font-size="20" fill="#5b4a2a"></text>
                <rect class="needle-glow" x="${EYE - 6}" y="${Y - 12}" width="${TIP - EYE + 12}" height="24" rx="12" fill="#ffe46b" opacity="0"/>
                <path d="M${EYE} ${Y - 5} H${TIP - 40} L${TIP} ${Y} L${TIP - 40} ${Y + 5} H${EYE}Z" fill="#9aa3ad" stroke="#6d7781" stroke-width="2"/>
                <ellipse cx="${EYE + 18}" cy="${Y}" rx="9" ry="3" fill="#f3ecd9"/>
                <text x="${EYE}" y="${Y + 44}" text-anchor="middle" ${HEAD} font-size="18" fill="#5b4a2a">${t("m15.lab.eye")}</text>
                <text x="${TIP}" y="${Y + 44}" text-anchor="middle" ${HEAD} font-size="18" fill="#5b4a2a">${t("m15.lab.point")}</text>
                <path d="M260 330 H540" stroke="#e23b3b" stroke-width="5" stroke-dasharray="10 8"/><path d="M560 330 L536 316 V344Z" fill="#e23b3b"/>
                <g class="mag" tabindex="0" role="button" aria-label="${t("m15.lab.magnetAria")}">
                  <rect x="-60" y="-20" width="60" height="40" rx="5" fill="#3f7fd9"/><rect x="0" y="-20" width="60" height="40" rx="5" fill="#e23b3b"/>
                  <text x="-30" y="8" text-anchor="middle" ${HEAD} font-size="22" fill="#fff">S</text><text x="30" y="8" text-anchor="middle" ${HEAD} font-size="22" fill="#fff">N</text></g>
              </g>
              <g class="float" style="display:none">
                <g class="bowl"><circle cx="400" cy="210" r="170" fill="#cfd8e0"/><circle cx="400" cy="210" r="155" fill="#7cc8ff"/>
                  <circle cx="340" cy="150" r="30" fill="#fff" opacity=".25"/><path d="M386 40 h28 l-6 -14 h-16z" fill="#9aa3ad"/><circle cx="400" cy="210" r="42" fill="#c9965a" stroke="#8a5a2b" stroke-width="4"/></g>
                <g class="fneedle"><path d="M300 207 H470 L500 210 L470 213 H300Z" fill="#9aa3ad" stroke="#6d7781" stroke-width="2"/><path d="M470 207 L500 210 L470 213Z" fill="#e23b3b"/></g>
                <g transform="translate(700 90)"><circle r="44" fill="#f3f9fd" stroke="#7a8592" stroke-width="5"/><path d="M0 -32 L9 0 H-9Z" fill="#e23b3b"/><path d="M0 32 L9 0 H-9Z" fill="#9aa3ad"/>
                  <text y="-52" text-anchor="middle" ${HEAD} font-size="18" fill="#5b4a2a">${t("m15.lab.real")}</text></g>
                <text x="400" y="30" text-anchor="middle" ${HEAD} font-size="22" fill="#e23b3b">N ↑</text>
              </g>
            </svg>
            <div class="m15-tools">
              <button class="btn small ghost" type="button" data-act="stroke">${t("m15.lab.strokeBtn")}</button>
              <button class="btn small" type="button" data-act="float" disabled>${t("m15.lab.floatBtn")}</button>
              <button class="btn small" type="button" data-act="turn" hidden disabled>${t("m15.lab.turnBtn")}</button>
            </div>
            <p class="sim-help">${t("m15.lab.help")}</p></div>`;
          const svg = el.querySelector("svg"), mag = el.querySelector(".mag");
          const floatBtn = el.querySelector('[data-act="float"]'), turnBtn = el.querySelector('[data-act="turn"]'), strokeBtn = el.querySelector('[data-act="stroke"]');
          const fneedle = el.querySelector(".fneedle"), bowl = el.querySelector(".bowl");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m15.lab.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const say = key => { if (key === last) return; last = key; ctx.say(key); };
          const pos = { x: 140, y: 140 };
          function paint() {
            mag.setAttribute("transform", `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})`);
            el.querySelector(".meter").setAttribute("width", 300 * Math.min(1, strokes / NEED));
            el.querySelector(".mtext").textContent = t("m15.lab.meter", { n: Math.min(strokes, NEED), m: NEED });
            el.querySelector(".needle-glow").setAttribute("opacity", (Math.min(1, strokes / NEED) * .8).toFixed(2));
          }
          function stroke(dir) {
            if (stage !== "stroke") return;
            if (dir > 0) {
              strokes = Math.min(NEED, strokes + 1);
              Quest.Sfx.tone(500 + strokes * 50, .08, "sine", .05);
              if (strokes === 1) say("m15.lab.first");
              if (strokes === NEED) { Sfx.ding(); floatBtn.disabled = false; strokeBtn.disabled = true; ctx.react("jump"); say("m15.lab.ready"); }
            } else {
              strokes = Math.max(0, strokes - 2); Sfx.tone(180, .15, "sine", .06);
              say("m15.lab.backwards");
            }
            paint();
          }
          /* a stroke = the magnet slides along the needle from the eye past the point (backwards undoes it) */
          function moveMag(x, y) {
            pos.x = Math.max(70, Math.min(730, x)); pos.y = Math.max(30, Math.min(390, y));
            const onNeedle = Math.abs(pos.y - Y) < 60;
            if (!onNeedle) armed = null;
            else if (pos.x < EYE + 40) { if (armed === "tip") stroke(-1); armed = "eye"; }
            else if (pos.x > TIP - 40) { if (armed === "eye") stroke(1); armed = "tip"; }
            paint();
          }
          const toSvg = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); };
          let dragging = false;
          svg.addEventListener("pointerdown", e => {
            if (stage !== "stroke") return;
            e.preventDefault(); dragging = true; armed = null;
            try { svg.setPointerCapture(e.pointerId); } catch (_) { /* synthetic pointer */ }
            const p = toSvg(e); moveMag(p.x, p.y);
          });
          svg.addEventListener("pointermove", e => { if (dragging) { const p = toSvg(e); moveMag(p.x, p.y); } });
          ["pointerup", "pointercancel"].forEach(ev => svg.addEventListener(ev, () => { dragging = false; armed = null; }));
          mag.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); strokeBtn.click(); } });

          const sw = swinger(a => fneedle.setAttribute("transform", `rotate(${a.toFixed(2)} 400 210)`), () => {
            if (stage === "float") { stage = "turn"; turnBtn.disabled = false; say("m15.lab.north"); }
            else if (stage === "turn" && turns > 0) {
              turnBtn.disabled = false;
              if (turns >= 2 && !hint.dataset.done) {
                hint.dataset.done = "1"; hint.textContent = "★"; ctx.unlock(); Sfx.win(); ctx.react("jump");
                last = ""; ctx.say(t("m15.lab.done"));
              } else say("m15.lab.back");
            }
          });
          let bowlAngle = 0;
          el.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return;
            if (b.dataset.act === "stroke" && stage === "stroke") {
              // the slow, automatic stroke for anyone who can't drag
              strokeBtn.disabled = true;
              let x = 140; pos.y = Y - 40; armed = null; moveMag(x, pos.y);
              const tick = setInterval(() => {
                x += 40; moveMag(x, Y - 40);
                if (x >= 680) { clearInterval(tick); pos.y = 140; moveMag(680, 140); if (strokes < NEED) strokeBtn.disabled = false; }
              }, 30);
            } else if (b.dataset.act === "float" && stage === "stroke") {
              stage = "float"; Sfx.pop();
              el.querySelector(".bench").style.display = "none"; el.querySelector(".float").style.display = "";
              floatBtn.hidden = true; strokeBtn.hidden = true; turnBtn.hidden = false;
              el.querySelector(".sim-help").textContent = t("m15.lab.helpFloat");
              say("m15.lab.floating");
              sw.set(30); sw.go(NORTH, .5);
            } else if (b.dataset.act === "turn" && stage === "turn") {
              turns++; Sfx.snap(); turnBtn.disabled = true;
              bowlAngle += 90; bowl.style.transform = `rotate(${bowlAngle}deg)`;
              sw.set(sw.angle + 80); sw.go(NORTH, .5);
            }
          });
          paint();
          return { enter() { ctx.say("m15.lab.intro"); }, leave() { sw.stop(); } };
        }
      },

      /* follow the clues through the dark with a compass: N, E, S, W buttons */
      treasure: {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const C = 70, X0 = 30, Y0 = 30, N = 5;
          const STEP = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
          const CLUES = [["N", 3], ["E", 4], ["S", 2], ["W", 1]];
          let at = [0, 4], clue = 0, left = CLUES[0][1], done = false;
          const seen = new Set(["0,4"]);
          el.innerHTML = `<div class="m15-map">
            <div><p class="clue"></p><div class="panel"><svg viewBox="0 0 410 410" role="img" aria-label="${t("m15.map.aria")}"></svg></div></div>
            <div class="m15-pad">${["N", "W", "E", "S"].map(d => `<button type="button" data-d="${d}" aria-label="${t("m15.map.dirs." + d)}">${t("m15.map.letters." + d)}</button>`).join("")}
              <div class="mid">${Quest.Art.svg("m15.compass")}</div></div>
          </div>`;
          const svg = el.querySelector("svg"), clueEl = el.querySelector(".clue");
          const hint = document.createElement("span");
          hint.className = "hint"; hint.textContent = t("m15.map.progress");
          ctx.el.querySelector(".continue-row").prepend(hint);
          const cx = c => X0 + c * C + C / 2, cy = r => Y0 + r * C + C / 2;
          function draw() {
            let cells = "";
            for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
              const lit = seen.has(`${c},${r}`);
              cells += `<rect x="${X0 + c * C + 2}" y="${Y0 + r * C + 2}" width="${C - 4}" height="${C - 4}" rx="8" fill="${lit ? "#2c6f8f" : "#0b2234"}"/>`;
            }
            const chest = done ? `<g transform="translate(${cx(3) - 35} ${cy(3) - 30}) scale(.5)">${Quest.Art.raw("m15.chest")}</g>` : "";
            svg.innerHTML = `<rect width="410" height="410" rx="16" fill="#061522"/>${cells}
              <text x="205" y="22" text-anchor="middle" ${HEAD} font-size="20" fill="#ff8a7a">N</text>
              <circle cx="${cx(at[0])}" cy="${cy(at[1])}" r="56" fill="#ffe46b" opacity=".18"/>${chest}
              <g class="pulpo" style="transform: translate(${cx(at[0])}px, ${cy(at[1])}px)"><circle r="20" fill="#f6b90b"/><circle cx="-7" cy="-4" r="4" fill="#fff"/><circle cx="7" cy="-4" r="4" fill="#fff"/>
                <circle cx="-7" cy="-4" r="2" fill="#111"/><circle cx="7" cy="-4" r="2" fill="#111"/><path d="M-14 16 q-4 10 2 14 M0 18 v12 M14 16 q4 10 -2 14" stroke="#f6b90b" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
            clueEl.innerHTML = done ? t("m15.map.found") : t("m15.map.clue", { n: clue + 1, steps: left, dir: t("m15.map.dirs." + CLUES[clue][0]) });
          }
          function go(d) {
            if (done) return;
            const want = CLUES[clue][0];
            if (d !== want) {
              Sfx.tone(160, .15, "sine", .06);
              const p = svg.querySelector(".pulpo"); p.classList.remove("bonk"); void p.getBBox(); p.classList.add("bonk");
              ctx.say(t("m15.map.wrong", { dir: t("m15.map.dirs." + d), want: t("m15.map.dirs." + want) }));
              return;
            }
            at = [at[0] + STEP[d][0], at[1] + STEP[d][1]]; seen.add(at.join(","));
            Sfx.tone(520, .07, "sine", .05);
            left--;
            if (!left) {
              clue++;
              if (clue === CLUES.length) {
                done = true; hint.textContent = "★"; ctx.unlock(); Sfx.win(); ctx.react("jump");
                ctx.say(t("m15.map.done"));
              } else { left = CLUES[clue][1]; Sfx.ding(); ctx.say(t("m15.map.next")); }
            }
            draw();
          }
          el.addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (b) go(b.dataset.d); });
          el.addEventListener("keydown", e => {
            const d = { ArrowUp: "N", ArrowDown: "S", ArrowLeft: "W", ArrowRight: "E" }[e.key];
            if (d && e.target.closest(".m15-pad")) { e.preventDefault(); go(d); }
          });
          draw();
          return { enter() { ctx.say("m15.map.intro"); } };
        }
      }
    }
  });
})();
