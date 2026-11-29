/* Pulpo's Power Quests — interactive circuit board.
   Parts look like the kit's green modules. Kids clip wires between knobs (terminals);
   a small nodal-analysis solver works out which bulbs glow and how brightly
   (so series bulbs really are dimmer than parallel ones).

   new CircuitBoard(svgEl, {
     parts: [{ id: "B", type: "battery", x, y, cells: 1 }, { id: "S", type: "switch", x, y },
             { id: "L", type: "bulb", x, y, removable: true, tint: "red" }, { id: "G", type: "clips", x, y },
             { id: "T", type: "switch2", x, y },   // two-way switch: common c, joined to a (up) or b (down)
             { id: "D", type: "led", x, y },       // one-way: lights only when current goes in at a (+, long leg)
             { id: "Z", type: "buzzer", x, y }, { id: "R", type: "reed", x, y }],  // reed: closed while the magnet is near
     editable: true,            // can kids add/remove wires?
     onChange(state, reason) {} // state: { short, bulbs: {L: 0..1}, clips: {G: current}, maxB }
   });
   board.load({ wires: [["B.p", "S.a", locked?]], switches: { S: true, T: true, R: false },   (T true: c–a; R true: magnet near)
                loose: { L: false }, objects: { G: obj } });
   state also has: leds {D: 0..1}, reversed {D: true}, buzzers {Z: 0..1}
*/
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const t = (k, v) => Quest.t(k, v);
  const GEOM = {
    battery: { w: 260, h: 104, terms: { n: [32, 68], p: [228, 68] } },
    switch: { w: 200, h: 100, terms: { a: [32, 64], b: [168, 64] } },
    bulb: { w: 180, h: 104, terms: { a: [30, 68], b: [150, 68] } },
    clips: { w: 220, h: 104, terms: { a: [30, 68], b: [190, 68] } },
    switch2: { w: 220, h: 132, terms: { c: [32, 70], a: [188, 30], b: [188, 110] } },
    led: { w: 180, h: 104, terms: { a: [30, 68], b: [150, 68] } },
    buzzer: { w: 180, h: 104, terms: { a: [30, 68], b: [150, 68] } },
    reed: { w: 220, h: 104, terms: { a: [30, 68], b: [190, 68] } }
  };
  const TINT = { red: ["#ff6b5e", "#ffb3a8"], green: ["#5fe08d", "#b9f5cd"], yellow: ["#fff3a0", "#f5ebbc"] };
  const TERM_COLOR = { n: "#23262b", p: "#e23b3b", a: "#e23b3b", b: "#23262b", c: "#f6b90b" };
  const WIRE_COLORS = ["#e23b3b", "#2b2f36", "#f6b90b", "#3fa9f5", "#5fd38d", "#c77dff"];
  const LIT = 0.02;
  const LED_MIN = 0.6;
  const termColor = (p, k) => (p.type === "switch2" ? (k === "c" ? "#f6b90b" : "#23262b") : TERM_COLOR[k]);
  let seq = 0;

  function gauss(A, z) {
    const n = z.length;
    for (let c = 0; c < n; c++) {
      let piv = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      [A[c], A[piv]] = [A[piv], A[c]]; [z[c], z[piv]] = [z[piv], z[c]];
      const d = A[c][c] || 1e-12;
      for (let r = c + 1; r < n; r++) {
        const k = A[r][c] / d; if (!k) continue;
        for (let j = c; j < n; j++) A[r][j] -= k * A[c][j];
        z[r] -= k * z[c];
      }
    }
    const x = new Array(n).fill(0);
    for (let r = n - 1; r >= 0; r--) {
      let s = z[r]; for (let j = r + 1; j < n; j++) s -= A[r][j] * x[j];
      x[r] = s / (A[r][r] || 1e-12);
    }
    return x;
  }

  class CircuitBoard {
    constructor(svg, opts) {
      this.svg = svg; this.uid = "cb" + (++seq);
      this.W = opts.width || 800; this.H = opts.height || 460;
      this.parts = opts.parts; this.byId = {};
      this.parts.forEach(p => this.byId[p.id] = p);
      this.editable = opts.editable !== false;
      this.onChange = opts.onChange || (() => {});
      this.wires = []; this.switches = {}; this.loose = {}; this.objects = {}; this.buzzing = {};
      this.selected = null; this.state = null; this.wasShort = false;
      svg.setAttribute("viewBox", `0 0 ${this.W} ${this.H}`);
      svg.classList.toggle("board-locked", !this.editable);
      svg.setAttribute("aria-label", t("sim.aria"));
      this.build();
    }

    termIds() { return this.parts.flatMap(p => Object.keys(GEOM[p.type].terms).map(k => `${p.id}.${k}`)); }
    pos(tid) {
      const [pid, k] = tid.split("."); const p = this.byId[pid]; const g = GEOM[p.type]; const [dx, dy] = g.terms[k];
      return { x: p.x + (p.flip ? g.w - dx : dx), y: p.y + dy };   // flip: mirrored left ↔ right
    }

    /* ---------- drawing ---------- */
    build() {
      const u = this.uid;
      const back = [], front = [];
      this.parts.forEach(p => {
        const g = GEOM[p.type];
        const base = `<rect width="${g.w}" height="${g.h}" rx="16" fill="url(#${u}mod)" stroke="#4f9a32" stroke-width="3"/>`;
        const label = (txt) => `<text x="${g.w / 2}" y="${g.h - 11}" font-size="${txt.length > 9 ? 13 : 16}" fill="#2f6b1c" text-anchor="middle">${txt}</text>`;
        let body = "";
        if (p.type === "battery") {
          const c = p.cells || 1, cw = 150 / c;
          for (let i = 0; i < c; i++) {
            const x = 56 + i * cw;
            body += `<rect x="${x}" y="14" width="${cw - 8}" height="40" rx="9" fill="#2d3540"/><rect x="${x}" y="14" width="${(cw - 8) * .46}" height="40" rx="9" fill="#f6b90b"/><rect x="${x + cw - 8}" y="26" width="6" height="16" rx="2" fill="#c3cbd3"/>`;
          }
          body += `<text x="32" y="44" font-size="30" fill="#23262b" text-anchor="middle">−</text><text x="228" y="42" font-size="26" fill="#b52121" text-anchor="middle">+</text>`;
          body += label(t("part.battery") + (c > 1 ? ` ×${c}` : ""));
          body += `<g class="ink" opacity="0" style="transition:opacity .3s"><circle cx="130" cy="40" r="60" fill="#2a1747"/><circle cx="80" cy="25" r="40" fill="#3a2160"/><circle cx="190" cy="30" r="44" fill="#2a1747"/>
                   <text x="130" y="52" text-anchor="middle" font-size="30" fill="#fff">${t("sim.zap")}</text></g>`;
        } else if (p.type === "switch") {
          body += `<rect x="142" y="24" width="16" height="22" rx="3" fill="#c3cbd3"/><circle cx="62" cy="34" r="9" fill="#c3cbd3"/>`;
          body += `<g transform="translate(62 34)"><g class="lever"><line x1="0" y1="0" x2="90" y2="0" stroke="#c3cbd3" stroke-width="9" stroke-linecap="round"/><line x1="90" y1="0" x2="116" y2="0" stroke="#2d3540" stroke-width="12" stroke-linecap="round"/></g></g>`;
          body += `<rect class="tappable" data-switch="${p.id}" x="48" y="-34" width="150" height="80" fill="transparent" role="button" tabindex="0" aria-label="${t("sim.switchAria")}"/>`;
          body += `<text class="swstate" x="100" y="-12" font-size="18" fill="#ffe46b" text-anchor="middle"></text>`;
          body += label(p.label || t("part.switch"));
        } else if (p.type === "bulb") {
          back.push(`<circle class="glow" data-glow="${p.id}" cx="${p.x + 90}" cy="${p.y - 66}" r="130" fill="url(#${u}glow)" opacity="0"/>`);
          body += `<rect x="66" y="-30" width="48" height="34" rx="4" fill="#c3cbd3"/><path d="M66 -22 h48 M66 -14 h48 M66 -6 h48" stroke="#9aa3ad" stroke-width="2"/>`;
          body += `<g class="screw${p.removable ? " tappable" : ""}" data-bulb="${p.id}" ${p.removable ? `role="button" tabindex="0" aria-label="${t("sim.bulbAria")}"` : ""}>
                     <circle class="glass" cx="90" cy="-66" r="40" fill="#e9eff4" stroke="#b7c2cc" stroke-width="3" opacity=".95"/>
                     <path class="fil" d="M76 -48 q7 -26 14 -8 q7 -26 14 8" fill="none" stroke="#7a6a50" stroke-width="3"/>
                     <rect x="72" y="-30" width="36" height="6" fill="#c3cbd3"/></g>`;
          body += label(p.label || t("part.bulb"));
        } else if (p.type === "switch2") {
          body += `<rect x="168" y="18" width="14" height="24" rx="3" fill="#c3cbd3"/><rect x="168" y="98" width="14" height="24" rx="3" fill="#c3cbd3"/><circle cx="62" cy="70" r="9" fill="#c3cbd3"/>`;
          body += `<g transform="translate(62 70)"><g class="lever2"><line x1="0" y1="0" x2="96" y2="0" stroke="#c3cbd3" stroke-width="9" stroke-linecap="round"/><line x1="96" y1="0" x2="122" y2="0" stroke="#2d3540" stroke-width="12" stroke-linecap="round"/></g></g>`;
          body += `<rect class="tappable" data-switch2="${p.id}" x="48" y="6" width="150" height="104" fill="transparent" role="button" tabindex="0" aria-label="${t("sim.switch2Aria")}"/>`;
          body += (p.labels || []).map((l, i) => `<text x="150" y="${i ? 128 : 16}" font-size="15" fill="#2f6b1c" text-anchor="middle">${l}</text>`).join("");
          body += label(p.label || t("part.switch2"));
        } else if (p.type === "led") {
          const [on] = TINT[p.tint || "red"];
          back.push(`<circle class="glow" data-glow="${p.id}" cx="${p.x + 90}" cy="${p.y - 40}" r="90" fill="${on}" opacity="0" style="filter:blur(18px)"/>`);
          body += `<path d="M76 4 V-12 M104 4 V-6" stroke="#9aa3ad" stroke-width="4"/>`;
          body += `<path class="dome" d="M70 -12 V-44 a20 20 0 0 1 40 0 V-12 Z" fill="${TINT[p.tint || "red"][1]}" stroke="#b7c2cc" stroke-width="3" opacity=".9"/><rect x="66" y="-14" width="48" height="8" rx="3" fill="#d9e1e8"/>`;
          body += `<text x="36" y="34" font-size="22" fill="#b52121" text-anchor="middle">+</text><text x="144" y="34" font-size="26" fill="#23262b" text-anchor="middle">−</text>`;
          body += `<path d="M80 34 h20 M100 22 v24 M80 22 l20 12 l-20 12z" stroke="#2f6b1c" stroke-width="3" fill="#2f6b1c"/>`;
          body += label(p.label || t("part.led"));
        } else if (p.type === "buzzer") {
          body += `<g class="waves" opacity="0"><path d="M126 -26 q10 12 0 24 M138 -34 q16 20 0 40 M54 -26 q-10 12 0 24 M42 -34 q-16 20 0 40" stroke="#ffe46b" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
          body += `<g class="buzz-body"><rect x="58" y="-36" width="64" height="44" rx="10" fill="#23262b"/><circle cx="90" cy="-14" r="9" fill="#3a3f47"/><circle cx="90" cy="-14" r="3" fill="#111"/></g>`;
          body += label(p.label || t("part.buzzer"));
        } else if (p.type === "reed") {
          body += `<rect x="52" y="20" width="116" height="26" rx="13" fill="#dff3ff" stroke="#9cc1d8" stroke-width="3" opacity=".95"/>`;
          body += `<g class="reeds"><path class="reedL" d="M58 33 H112" stroke="#7a6a50" stroke-width="4" stroke-linecap="round"/><path class="reedR" d="M162 33 H106" stroke="#7a6a50" stroke-width="4" stroke-linecap="round"/></g>`;
          body += `<path d="M30 68 V33 H58 M190 68 V33 H162" stroke="#9aa3ad" stroke-width="4" fill="none"/>`;
          body += `<g class="magnet tappable" data-reed="${p.id}" role="button" tabindex="0" aria-label="${t("sim.magnetAria")}">
                     <rect x="70" y="-66" width="80" height="30" rx="6" fill="transparent"/>
                     <rect x="70" y="-62" width="40" height="24" rx="4" fill="#e23b3b"/><rect x="110" y="-62" width="40" height="24" rx="4" fill="#3f7fd9"/>
                     <text x="90" y="-44" font-size="16" fill="#fff" text-anchor="middle">N</text><text x="130" y="-44" font-size="16" fill="#fff" text-anchor="middle">S</text></g>`;
          body += label(p.label || t("part.reed"));
        } else if (p.type === "clips") {
          body += `<path d="M30 68 Q34 30 80 30" stroke="#e23b3b" stroke-width="6" fill="none"/><path d="M190 68 Q186 30 140 30" stroke="#2b2f36" stroke-width="6" fill="none"/>`;
          body += `<path d="M76 20 L106 30 L76 40Z" fill="#9aa3ad" stroke="#6d7781" stroke-width="2"/><path d="M144 20 L114 30 L144 40Z" fill="#9aa3ad" stroke="#6d7781" stroke-width="2"/>`;
          body += `<text class="obj" data-obj="${p.id}" x="110" y="32" font-size="52" text-anchor="middle" dominant-baseline="middle"></text>`;
          body += `<text class="objq" data-objq="${p.id}" x="110" y="40" font-size="34" fill="#ffe46b" text-anchor="middle">?</text>`;
          body += label(t("part.clips"));
        }
        if (p.flip) { // mirror the drawing, but keep the writing readable
          const texts = []; body = body.replace(/<text[^>]*>[^<]*<\/text>/g, m => { texts.push(m); return ""; });
          body = `<g transform="translate(${g.w} 0) scale(-1 1)">${body}</g>${texts.join("")}`;
        }
        front.push(`<g data-part="${p.id}" transform="translate(${p.x} ${p.y})">${base}${body}</g>`);
      });

      this.svg.innerHTML = `
        <defs>
          <radialGradient id="${u}glow"><stop offset="0" stop-color="#fff3a0" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe46b" stop-opacity=".35"/><stop offset="1" stop-color="#ffe46b" stop-opacity="0"/></radialGradient>
          <linearGradient id="${u}mod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6e985"/><stop offset="1" stop-color="#6fc24b"/></linearGradient>
        </defs>
        <g>${back.join("")}</g>
        <g font-family="Baloo 2, sans-serif" font-weight="800">${front.join("")}</g>
        <g class="wires"></g>
        <line class="band" stroke="#ffe46b" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round" visibility="hidden"/>
        <g class="terms"></g>`;
      this.wiresG = this.svg.querySelector(".wires");
      this.termsG = this.svg.querySelector(".terms");
      this.band = this.svg.querySelector(".band");

      this.termIds().forEach(id => {
        const { x, y } = this.pos(id); const k = id.split(".")[1];
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "term"); g.dataset.t = id; g.setAttribute("transform", `translate(${x} ${y})`);
        if (this.editable) { g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", t("sim.knobAria")); }
        g.innerHTML = `<circle class="hit" r="34"/><circle class="ring" r="24" fill="none" stroke="#ffe46b" stroke-width="5"/>
          <circle class="knob" r="17" fill="${termColor(this.byId[id.split(".")[0]], k)}" stroke="rgba(0,0,0,.35)" stroke-width="3"/><circle r="8" fill="rgba(255,255,255,.25)"/>
          <path d="M-5 0 H5 M0 -5 V5" stroke="rgba(255,255,255,.6)" stroke-width="2.5" stroke-linecap="round"/>`;
        this.termsG.appendChild(g);
      });
      this.bindEvents();
    }

    bindEvents() {
      const svg = this.svg;
      const activate = (e) => {
        const term = e.target.closest(".term");
        if (term && this.editable) { this.tapTerm(term.dataset.t); return; }
        const sw = e.target.closest("[data-switch]");
        if (sw) { const id = sw.dataset.switch; this.switches[id] = !this.switches[id]; Quest.Sfx.snap(); this.update("switch"); return; }
        const sw2 = e.target.closest("[data-switch2]");
        if (sw2) { const id = sw2.dataset.switch2; this.switches[id] = !this.switches[id]; Quest.Sfx.snap(); this.update("switch"); return; }
        const reed = e.target.closest("[data-reed]");
        if (reed) { const id = reed.dataset.reed; this.switches[id] = !this.switches[id]; Quest.Sfx.pop(); this.update("magnet"); return; }
        const bulb = e.target.closest(".screw.tappable");
        if (bulb) { const id = bulb.dataset.bulb; this.loose[id] = !this.loose[id]; Quest.Sfx.pop(); this.update("bulb"); return; }
        const wire = e.target.closest(".wire.removable");
        if (wire) { this.wires.splice(+wire.dataset.i, 1); Quest.Sfx.pop(); this.update("wire-"); }
      };
      svg.addEventListener("click", activate);
      svg.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(e); } });
      svg.addEventListener("pointermove", e => {
        if (!this.selected) return;
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse()); const s = this.pos(this.selected);
        this.band.setAttribute("x1", s.x); this.band.setAttribute("y1", s.y);
        this.band.setAttribute("x2", p.x); this.band.setAttribute("y2", p.y); this.band.setAttribute("visibility", "visible");
      });
    }

    tapTerm(id) {
      this.band.setAttribute("visibility", "hidden");
      if (!this.selected) { this.selected = id; Quest.Sfx.click(); this.render(); return; }
      if (this.selected === id) { this.selected = null; this.render(); return; }
      const a = this.selected; this.selected = null;
      if (this.wires.some(w => (w.a === a && w.b === id) || (w.a === id && w.b === a))) { Quest.toast(t("sim.already")); this.render(); return; }
      this.wires.push({ a, b: id, locked: false }); Quest.Sfx.snap();
      this.update("wire+");
    }

    wirePath(a, b) {
      const p = this.pos(a), q = this.pos(b);
      const sag = Math.min(60 + Math.abs(p.x - q.x) * .12, (this.H - 12 - Math.max(p.y, q.y)) / .75);
      return `M${p.x} ${p.y} C${p.x} ${p.y + sag} ${q.x} ${q.y + sag} ${q.x} ${q.y}`;
    }

    render() {
      const s = this.state || this.solve();
      const dur = (0.35 + 0.6 * (1 - Math.sqrt(Math.min(1, s.power || s.maxB)))).toFixed(2);
      this.wiresG.innerHTML = this.wires.map((w, i) => {
        const d = this.wirePath(w.a, w.b);
        const active = !s.short && s.find && s.activeNets.has(s.find(w.a));
        return `<g class="wire${this.editable && !w.locked ? " removable" : ""}" data-i="${i}">
          <path class="hitw" d="${d}"/><path class="main" d="${d}" fill="none" stroke="${WIRE_COLORS[i % WIRE_COLORS.length]}" stroke-width="8" stroke-linecap="round"/>
          ${active ? `<path class="flowline" d="${d}" style="animation-duration:${dur}s"/>` : ""}</g>`;
      }).join("");
      this.parts.forEach(p => {
        const el = this.svg.querySelector(`[data-part="${p.id}"]`);
        if (p.type === "switch") {
          el.querySelector(".lever").classList.toggle("open", !this.switches[p.id]);
          el.querySelector(".swstate").textContent = t(this.switches[p.id] ? "sim.closed" : "sim.open");
        } else if (p.type === "bulb") {
          const b = s.bulbs[p.id] || 0, on = b > LIT;
          this.svg.querySelector(`[data-glow="${p.id}"]`).setAttribute("opacity", on ? (0.3 + 0.7 * Math.min(1, b)).toFixed(2) : 0);
          const tint = p.tint && TINT[p.tint];
          el.querySelector(".glass").setAttribute("fill", on ? (tint ? tint[0] : b > .6 ? "#fff3a0" : "#f5ebbc") : tint ? tint[1] : "#e9eff4");
          el.querySelector(".fil").setAttribute("stroke", on ? "#ff9f1a" : "#7a6a50");
          el.querySelector(".screw").classList.toggle("loose", !!this.loose[p.id]);
        } else if (p.type === "switch2") {
          el.querySelector(".lever2").setAttribute("transform", `rotate(${this.switches[p.id] ? -24 : 24})`);
        } else if (p.type === "led") {
          const b = s.leds[p.id] || 0, on = b > LIT, [hot, cold] = TINT[p.tint || "red"];
          this.svg.querySelector(`[data-glow="${p.id}"]`).setAttribute("opacity", on ? (0.45 + 0.5 * Math.min(1, b)).toFixed(2) : 0);
          el.querySelector(".dome").setAttribute("fill", on ? hot : cold);
        } else if (p.type === "buzzer") {
          const on = (s.buzzers[p.id] || 0) > LIT;
          el.querySelector(".waves").setAttribute("opacity", on ? 1 : 0);
          el.querySelector(".buzz-body").classList.toggle("buzzing", on);
          if (on && !this.buzzing[p.id]) buzz();
          this.buzzing[p.id] = on;
        } else if (p.type === "reed") {
          const near = !!this.switches[p.id];
          el.querySelector(".magnet").setAttribute("transform", near ? "translate(0 30)" : "translate(0 -10)");
          el.querySelector(".reedL").setAttribute("d", near ? "M58 33 H110" : "M58 33 H104");
          el.querySelector(".reedR").setAttribute("d", near ? "M162 33 H108" : "M162 33 H114");
        } else if (p.type === "clips") {
          const o = this.objects[p.id];
          el.querySelector(".obj").textContent = o ? o.icon : "";
          el.querySelector(".objq").style.display = o ? "none" : "";
        } else if (p.type === "battery") {
          el.querySelector(".ink").setAttribute("opacity", s.short ? 1 : 0);
        }
      });
      this.termsG.querySelectorAll(".term").forEach(g => g.classList.toggle("sel", g.dataset.t === this.selected));
    }

    update(reason) {
      this.state = this.solve();
      if (this.state.short && !this.wasShort) Quest.Sfx.zap();
      this.wasShort = this.state.short;
      this.render();
      this.onChange(this.state, reason);
    }

    load(cfg = {}) {
      this.wires = (cfg.wires || []).map(([a, b, locked]) => ({ a, b, locked: !!locked }));
      this.switches = Object.assign({}, cfg.switches);
      this.loose = Object.assign({}, cfg.loose);
      this.objects = Object.assign({}, cfg.objects);
      this.selected = null; this.wasShort = false;
      this.update("load");
    }
    setObject(id, obj) { this.objects[id] = obj; this.update("object"); }

    /* union-find over a set of joins */
    nets(joinSwitches) {
      const parent = {}; this.termIds().forEach(k => parent[k] = k);
      const f = k => parent[k] === k ? k : (parent[k] = f(parent[k]));
      const u = (a, b) => { parent[f(a)] = f(b); };
      this.wires.forEach(w => u(w.a, w.b));
      if (joinSwitches) this.parts.forEach(p => {
        if ((p.type === "switch" || p.type === "reed") && joinSwitches[p.id]) u(`${p.id}.a`, `${p.id}.b`);
        if (p.type === "switch2") u(`${p.id}.c`, `${p.id}.${joinSwitches[p.id] ? "a" : "b"}`);
      });
      return { f, u };
    }
    /* are two knobs joined by wires alone? */
    sameNet(a, b) { const { f } = this.nets(null); return f(a) === f(b); }

    /* overrides: { switches: {S: false}, loose: {L1: true} } */
    solve(ov = {}) {
      const sw = Object.assign({}, this.switches, ov.switches);
      const loose = Object.assign({}, this.loose, ov.loose);
      const { f, u } = this.nets(sw);
      const fixed = []; let bat = null;
      this.parts.forEach(p => {
        const a = `${p.id}.a`, b = `${p.id}.b`;
        if (p.type === "battery") bat = p;
        if (p.type === "bulb" && !loose[p.id]) fixed.push({ id: p.id, a, b, r: 1, kind: "bulb" });
        if (p.type === "buzzer") fixed.push({ id: p.id, a, b, r: 1, kind: "buzzer" });
        if (p.type === "clips") {
          const o = this.objects[p.id];
          if (o && o.r === 0) u(a, b);
          else if (o && isFinite(o.r)) fixed.push({ id: p.id, a, b, r: o.r, kind: "clips" });
        }
      });
      const res = { short: false, bulbs: {}, clips: {}, leds: {}, reversed: {}, buzzers: {}, maxB: 0, power: 0, activeNets: new Set(), find: f };
      this.parts.forEach(p => {
        if (p.type === "bulb") res.bulbs[p.id] = 0; if (p.type === "clips") res.clips[p.id] = 0;
        if (p.type === "led") res.leds[p.id] = 0; if (p.type === "buzzer") res.buzzers[p.id] = 0;
      });
      const P = f(`${bat.id}.p`), N = f(`${bat.id}.n`);
      if (P === N) { res.short = true; return res; }

      const nets = [...new Set(this.termIds().map(f))].filter(n => n !== P && n !== N);
      const idx = new Map(nets.map((n, i) => [n, i]));
      const m = nets.length;
      const known = n => (n === P ? 1 : n === N ? 0 : null);
      const nodal = list => {
        const A = Array.from({ length: m }, (_, i) => { const r = new Array(m).fill(0); r[i] = 1e-9; return r; });
        const z = new Array(m).fill(0);
        list.forEach(r => {
          const na = f(r.a), nb = f(r.b), g = 1 / r.r;
          [[na, nb], [nb, na]].forEach(([x, y]) => {
            if (known(x) !== null) return;
            const i = idx.get(x); A[i][i] += g;
            if (known(y) === null) A[i][idx.get(y)] -= g; else z[i] += g * known(y);
          });
        });
        const v = m ? gauss(A, z) : [];
        return n => (known(n) !== null ? known(n) : v[idx.get(n)]);
      };
      // LEDs are one-way doors that also need a minimum push (about 60 % of the battery, so two LEDs
      // in a row stay dark): start with every LED conducting, switch off any that would carry current
      // backwards or get too little push, and solve again until nothing changes.
      let leds = this.parts.filter(p => p.type === "led").map(p => ({ id: p.id, a: `${p.id}.a`, b: `${p.id}.b`, r: 1, kind: "led" }));
      let volt = null;
      for (let k = 0; k < 8; k++) {
        volt = nodal(fixed.concat(leds));
        const back = leds.filter(r => volt(f(r.a)) - volt(f(r.b)) < LED_MIN);
        if (!back.length) break;
        back.forEach(r => { if (volt(f(r.a)) - volt(f(r.b)) < -1e-6) res.reversed[r.id] = true; });
        leds = leds.filter(r => !back.includes(r));
      }
      fixed.concat(leds).forEach(r => {
        const d = volt(f(r.a)) - volt(f(r.b)), I = d / r.r, pw = d * d / r.r;
        if (r.kind === "bulb") res.bulbs[r.id] = pw;
        else if (r.kind === "led") res.leds[r.id] = pw;
        else if (r.kind === "buzzer") res.buzzers[r.id] = pw;
        else res.clips[r.id] = Math.abs(I);
        if (Math.abs(I) > 0.01) { res.activeNets.add(f(r.a)); res.activeNets.add(f(r.b)); }
      });
      // an LED that is the right way round but still dark isn't "reversed"
      Object.keys(res.reversed).forEach(id => { if (res.leds[id] > LIT) delete res.reversed[id]; });
      res.maxB = Math.max(0, ...Object.values(res.bulbs));
      res.power = Math.max(res.maxB, ...Object.values(res.leds), ...Object.values(res.buzzers));
      return res;
    }
  }
  /* a short "bzz-bzz" when a buzzer starts */
  function buzz() { [0, .16, .32].forEach(w => Quest.Sfx.tone(196, .12, "square", .07, w)); }
  CircuitBoard.LIT = LIT;
  window.CircuitBoard = CircuitBoard;
})();
