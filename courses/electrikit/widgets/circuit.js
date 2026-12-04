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

   Measuring & motion parts (Zones 3–4):
     vmeter, ameter  voltmeter (+ a, − b; reads volts across) and ammeter (in the loop; reads amps through); range: full scale (3 V / 0.6 A)
     rheo            dimmer: a slider changes its resistance (board.setLevel(id, 0..1), 0 = no resistance)
     res             fixed resistor (r, in bulb units)
     motor, bell     spin / ring when current flows (a motor spins the other way if the current is reversed)
     coil            electromagnet: picks up paper clips; turns = level (10, 20 or 40; tap to change)
     solar, crank    sources instead of a battery: solar light = level 0..1 (tap the sun), crank = tap to turn; max: push at full level (default 1)
   Real volts: with opts.nominal (e.g. 3), a battery gives 1.5 V per cell and bulbs are "full" at 3 V,
   so 1 cell is dim and 3 cells are extra bright. Readings: state.meters {V: 1.5 (volts) | 0.3 (amps)},
   state.motors {M: −1..1}, state.bells {Q: 0..1}, state.coils {C: strength}, state.clipsHeld {C: n}.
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
    reed: { w: 220, h: 104, terms: { a: [30, 68], b: [190, 68] } },
    vmeter: { w: 200, h: 150, terms: { a: [36, 120], b: [164, 120] } },
    ameter: { w: 200, h: 150, terms: { a: [36, 120], b: [164, 120] } },
    rheo: { w: 260, h: 110, terms: { a: [30, 76], b: [230, 76] } },
    res: { w: 180, h: 104, terms: { a: [30, 68], b: [150, 68] } },
    motor: { w: 180, h: 104, terms: { a: [30, 68], b: [150, 68] } },
    bell: { w: 180, h: 104, terms: { a: [30, 68], b: [150, 68] } },
    coil: { w: 220, h: 104, terms: { a: [30, 68], b: [190, 68] } },
    solar: { w: 260, h: 110, terms: { n: [32, 76], p: [228, 76] } },
    crank: { w: 220, h: 110, terms: { n: [32, 76], p: [188, 76] } }
  };
  const SOURCES = { battery: 1, solar: 1, crank: 1 };
  const METER = { vmeter: { unit: "V", range: 3 }, ameter: { unit: "A", range: 0.6 } };
  const num = (v, d) => v.toLocaleString(Quest.i18n.lang, { minimumFractionDigits: d, maximumFractionDigits: d });
  const TINT = { red: ["#ff6b5e", "#ffb3a8"], green: ["#5fe08d", "#b9f5cd"], yellow: ["#fff3a0", "#f5ebbc"] };
  const TERM_COLOR = { n: "#23262b", p: "#e23b3b", a: "#e23b3b", b: "#23262b", c: "#f6b90b" };
  const WIRE_COLORS = ["#e23b3b", "#2b2f36", "#f6b90b", "#3fa9f5", "#5fd38d", "#c77dff"];
  const LIT = 0.02;
  const LED_MIN = 0.6;
  const termColor = (p, k) => (p.type === "switch2" ? (k === "c" ? "#f6b90b" : "#23262b") : TERM_COLOR[k]);
  const AMPS = 0.3;     // amps for one bulb at full brightness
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
      this.nominal = opts.nominal || 0; this.levels = {}; this.spin = {}; this.ringing = {};
      this.parts.forEach(p => { if (p.level != null) this.levels[p.id] = p.level; });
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
        } else if (METER[p.type]) {
          const m = Object.assign({}, METER[p.type], p.range && { range: p.range });
          body += `<rect x="20" y="10" width="160" height="88" rx="10" fill="#f3f9fd" stroke="#9cc1d8" stroke-width="3"/>
                   <path d="M40 84 A60 60 0 0 1 160 84" fill="none" stroke="#1d2b3a" stroke-width="3"/>
                   ${[0, .25, .5, .75, 1].map(k => { const a = (-60 + 120 * k) * Math.PI / 180; return `<path d="M${100 + Math.sin(a) * 60} ${90 - Math.cos(a) * 60} L${100 + Math.sin(a) * 52} ${90 - Math.cos(a) * 52}" stroke="#1d2b3a" stroke-width="3"/>`; }).join("")}
                   <text x="34" y="34" font-size="14" fill="#5b6b7c">0</text><text x="166" y="34" font-size="14" fill="#5b6b7c" text-anchor="end">${num(m.range, m.unit === "A" ? 1 : 0)}</text>
                   <g transform="translate(100 90)"><g class="needle"><path d="M0 0 V-56" stroke="#e23b3b" stroke-width="4" stroke-linecap="round"/></g></g><circle cx="100" cy="90" r="6" fill="#1d2b3a"/>
                   <text class="reading" x="100" y="116" font-size="20" fill="#1d2b3a" text-anchor="middle"></text>
                   <text x="36" y="104" font-size="18" fill="#b52121" text-anchor="middle">+</text><text x="164" y="104" font-size="22" fill="#23262b" text-anchor="middle">−</text>`;
          body += `<text x="100" y="58" font-size="26" fill="#9cc1d8" text-anchor="middle">${m.unit}</text>`;
          body += label(p.label || t("part." + p.type));
        } else if (p.type === "rheo") {
          body += `<rect class="rtrack tappable" data-rheo="${p.id}" x="40" y="14" width="180" height="40" rx="8" fill="#2d3540" role="slider" tabindex="0" aria-label="${t("sim.rheoAria")}"/>
                   <path d="M50 34 h160" stroke="#d9822b" stroke-width="10" stroke-dasharray="3 3" pointer-events="none"/>
                   <g class="rknob" pointer-events="none"><rect x="-12" y="8" width="24" height="52" rx="6" fill="#f6b90b" stroke="#b88a00" stroke-width="3"/></g>`;
          body += label(p.label || t("part.rheo"));
        } else if (p.type === "res") {
          body += `<path d="M44 30 h18 l8 -14 l14 28 l14 -28 l14 28 l14 -28 l8 14 h18" fill="none" stroke="#2d3540" stroke-width="5" stroke-linejoin="round"/>`;
          body += label(p.label || t("part.res"));
        } else if (p.type === "motor") {
          body += `<rect x="62" y="-26" width="56" height="40" rx="10" fill="#9aa3ad" stroke="#6d7781" stroke-width="3"/><rect x="86" y="-40" width="8" height="16" fill="#6d7781"/>
                   <g transform="translate(90 -48)"><g class="fan"><path d="M0 0 C-10 -30 10 -30 0 0 C30 -10 30 10 0 0 C10 30 -10 30 0 0 C-30 10 -30 -10 0 0Z" fill="#3fa9f5" stroke="#1f6fa8" stroke-width="2"/><circle r="5" fill="#1d2b3a"/></g></g>`;
          body += label(p.label || t("part.motor"));
        } else if (p.type === "bell") {
          body += `<g class="bellcup"><path d="M62 10 Q62 -40 90 -42 Q118 -40 118 10 Z" fill="#f6b90b" stroke="#b88a00" stroke-width="3"/><rect x="86" y="-50" width="8" height="10" fill="#b88a00"/></g>
                   <g class="hammer"><path d="M128 14 L104 -8" stroke="#6d7781" stroke-width="5"/><circle cx="102" cy="-10" r="7" fill="#2d3540"/></g>
                   <g class="rings" opacity="0"><path d="M50 -30 q-10 14 0 28 M40 -36 q-16 20 0 40 M130 -30 q10 14 0 28 M140 -36 q16 20 0 40" stroke="#ffe46b" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
          body += label(p.label || t("part.bell"));
        } else if (p.type === "coil") {
          body += `<rect x="52" y="20" width="116" height="20" rx="4" fill="#9aa3ad"/>`;
          body += `<g class="turns"></g><g class="paperclips"></g>`;
          body += `<rect class="tappable" data-coil="${p.id}" x="44" y="-10" width="132" height="60" fill="transparent" role="button" tabindex="0" aria-label="${t("sim.coilAria")}"/>`;
          body += label(p.label || t("part.coil"));
        } else if (p.type === "solar") {
          body += `<rect x="50" y="10" width="160" height="50" rx="4" fill="#1f3f7a" stroke="#c3cbd3" stroke-width="3"/>
                   <path d="M90 10 V60 M130 10 V60 M170 10 V60 M50 35 H210" stroke="#7cc8ff" stroke-width="2"/>
                   <text x="32" y="56" font-size="26" fill="#23262b" text-anchor="middle">−</text><text x="228" y="54" font-size="22" fill="#b52121" text-anchor="middle">+</text>
                   <g class="sun tappable" data-sun="${p.id}" role="button" tabindex="0" aria-label="${t("sim.sunAria")}">
                     <circle cx="130" cy="-52" r="34" fill="transparent"/>
                     <g class="rays"><path d="M130 -92 v12 M130 -24 v12 M90 -52 h12 M158 -52 h12 M102 -80 l8 8 M150 -32 l8 8 M158 -80 l-8 8 M110 -32 l-8 8" stroke="#ffd23a" stroke-width="5" stroke-linecap="round"/></g>
                     <circle class="disc" cx="130" cy="-52" r="18" fill="#ffd23a"/>
                     <path class="cloud" d="M104 -40 q0 -18 18 -18 q6 -14 22 -8 q16 -4 18 14 q12 2 10 14 z" fill="#dfe7ee" stroke="#9aa3ad" stroke-width="2"/></g>`;
          body += label(p.label || t("part.solar"));
        } else if (p.type === "crank") {
          body += `<rect x="60" y="14" width="100" height="44" rx="10" fill="#d9822b" stroke="#a35a18" stroke-width="3"/>
                   <text x="32" y="56" font-size="26" fill="#23262b" text-anchor="middle">−</text><text x="188" y="54" font-size="22" fill="#b52121" text-anchor="middle">+</text>
                   <g class="tappable" data-crank="${p.id}" role="button" tabindex="0" aria-label="${t("sim.crankAria")}">
                     <circle cx="110" cy="-30" r="44" fill="transparent"/>
                     <g transform="translate(110 -30)"><g class="wheel"><circle r="30" fill="#c3cbd3" stroke="#6d7781" stroke-width="4"/>
                       <path d="M0 0 L26 0" stroke="#6d7781" stroke-width="6"/><circle cx="26" cy="0" r="8" fill="#e23b3b"/></g></g></g>`;
          body += label(p.label || t("part.crank"));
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
        const rh = e.target.closest("[data-rheo]");
        if (rh && e.clientX) { const id = rh.dataset.rheo, p = this.toSvg(e), part = this.byId[id]; this.setLevel(id, (p.x - part.x - 50) / 160); Quest.Sfx.click(); return; }
        const sun = e.target.closest("[data-sun]");
        if (sun) { const id = sun.dataset.sun, v = this.level(id); this.setLevel(id, v >= 1 ? 0 : v >= .5 ? 1 : .5); Quest.Sfx.pop(); return; }
        const crank = e.target.closest("[data-crank]");
        if (crank) { this.turnCrank(crank.dataset.crank); return; }
        const coil = e.target.closest("[data-coil]");
        if (coil) { const id = coil.dataset.coil, n = this.level(id); this.setLevel(id, n >= 40 ? 10 : n >= 20 ? 40 : 20); Quest.Sfx.pop(); return; }
        const bulb = e.target.closest(".screw.tappable");
        if (bulb) { const id = bulb.dataset.bulb; this.loose[id] = !this.loose[id]; Quest.Sfx.pop(); this.update("bulb"); return; }
        const wire = e.target.closest(".wire.removable");
        if (wire) { this.wires.splice(+wire.dataset.i, 1); Quest.Sfx.pop(); this.update("wire-"); }
      };
      svg.addEventListener("click", activate);
      svg.addEventListener("keydown", e => {
        const rh = e.target.closest("[data-rheo]");
        if (rh && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); this.setLevel(rh.dataset.rheo, this.level(rh.dataset.rheo) + (e.key === "ArrowRight" ? .1 : -.1)); return; }
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(e); }
      });
      svg.addEventListener("pointermove", e => {
        if (!this.selected) return;
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse()); const s = this.pos(this.selected);
        this.band.setAttribute("x1", s.x); this.band.setAttribute("y1", s.y);
        this.band.setAttribute("x2", p.x); this.band.setAttribute("y2", p.y); this.band.setAttribute("visibility", "visible");
      });
    }

    toSvg(e) { const pt = this.svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(this.svg.getScreenCTM().inverse()); }
    /* level of a dimmer, solar panel (light), crank (speed) or coil (turns) */
    level(id) {
      if (id in this.levels) return this.levels[id];
      const ty = this.byId[id].type;
      return ty === "solar" ? 1 : ty === "coil" ? 20 : ty === "crank" ? 0 : .5;
    }
    setLevel(id, v, reason = "level") {
      const ty = this.byId[id].type;
      this.levels[id] = ty === "coil" ? v : Math.max(0, Math.min(1, v));
      this.update(reason);
    }
    /* each tap gives the crank a push; it slows down by itself */
    turnCrank(id) {
      Quest.Sfx.tone(140 + 200 * this.level(id), .08, "triangle", .06);
      this.levels[id] = Math.min(1, this.level(id) + .3);
      this.update("crank");
      if (this._crankTimer) return;
      this._crankTimer = setInterval(() => {
        const v = Math.max(0, this.level(id) - .04);
        this.levels[id] = v;
        if (!this.svg.isConnected || v === 0) { clearInterval(this._crankTimer); this._crankTimer = null; }
        this.update("crank");
      }, 120);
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
        } else if (METER[p.type]) {
          const m = Object.assign({}, METER[p.type], p.range && { range: p.range }), v = s.meters[p.id] || 0;
          const ang = Math.max(-64, Math.min(64, -60 + 120 * v / m.range));
          el.querySelector(".needle").setAttribute("transform", `rotate(${ang})`);
          el.querySelector(".reading").textContent = `${num(v, m.unit === "A" ? 2 : 1)} ${m.unit}`;
        } else if (p.type === "rheo") {
          el.querySelector(".rknob").setAttribute("transform", `translate(${50 + 160 * this.level(p.id)} 0)`);
          el.querySelector(".rtrack").setAttribute("aria-valuenow", Math.round(this.level(p.id) * 100));
        } else if (p.type === "motor") {
          const sp = s.motors[p.id] || 0, fan = el.querySelector(".fan");
          this.spin[p.id] = sp;
          fan.style.animation = Math.abs(sp) > LIT ? `${sp > 0 ? "spin" : "spinback"} ${(0.25 / Math.min(1.5, Math.abs(sp))).toFixed(2)}s linear infinite` : "none";
        } else if (p.type === "bell") {
          const on = (s.bells[p.id] || 0) > LIT;
          el.querySelector(".rings").setAttribute("opacity", on ? 1 : 0);
          el.querySelector(".hammer").classList.toggle("striking", on);
          if (on && !this.ringing[p.id]) [0, .18, .36].forEach(w => Quest.Sfx.tone(1568, .16, "sine", .08, w));
          this.ringing[p.id] = on;
        } else if (p.type === "coil") {
          const n = this.level(p.id), held = s.clipsHeld[p.id] || 0;
          const turns = Math.round(n / 4);
          el.querySelector(".turns").innerHTML = Array.from({ length: turns }, (_, i) => `<ellipse cx="${58 + i * (104 / Math.max(1, turns - 1))}" cy="30" rx="4" ry="16" fill="none" stroke="#d9822b" stroke-width="3"/>`).join("");
          el.querySelector(".paperclips").innerHTML = Array.from({ length: held }, (_, i) => `<path transform="translate(${66 + (i % 5) * 20} ${44 + Math.floor(i / 5) * 18}) rotate(${(i % 2 ? 1 : -1) * 12})" d="M0 0 v12 a4 4 0 0 0 8 0 v-10 a3 3 0 0 0 -6 0 v8" fill="none" stroke="#9aa3ad" stroke-width="2"/>`).join("");
        } else if (p.type === "solar") {
          const v = this.level(p.id);
          el.querySelector(".rays").setAttribute("opacity", v >= 1 ? 1 : v > 0 ? .35 : 0);
          el.querySelector(".disc").setAttribute("opacity", v > 0 ? 1 : .3);
          el.querySelector(".cloud").setAttribute("opacity", v >= 1 ? 0 : v > 0 ? .6 : 1);
        } else if (p.type === "crank") {
          this._angle = ((this._angle || 0) + this.level(p.id) * 70) % 360;
          el.querySelector(".wheel").setAttribute("transform", `rotate(${this._angle})`);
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
      this.levels = {}; this.parts.forEach(p => { if (p.level != null) this.levels[p.id] = p.level; });
      Object.assign(this.levels, cfg.levels);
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
      const lv = id => (ov.levels && id in ov.levels ? ov.levels[id] : this.level(id));
      const { f, u } = this.nets(sw);
      const fixed = []; let src = null;
      this.parts.forEach(p => {
        const a = `${p.id}.a`, b = `${p.id}.b`, ty = p.type;
        if (SOURCES[ty] && !src) src = p;
        if (ty === "bulb" && !loose[p.id]) fixed.push({ id: p.id, a, b, r: 1, kind: "bulb" });
        if (ty === "buzzer" || ty === "motor" || ty === "bell" || ty === "coil") fixed.push({ id: p.id, a, b, r: p.r || 1, kind: ty });
        if (ty === "res") fixed.push({ id: p.id, a, b, r: p.r || 1, kind: "res" });
        if (ty === "rheo") fixed.push({ id: p.id, a, b, r: 0.05 + 3.95 * lv(p.id), kind: "res" });
        if (ty === "ameter") fixed.push({ id: p.id, a, b, r: 0.002, kind: "ameter" });
        if (ty === "clips") {
          const o = this.objects[p.id];
          if (o && o.r === 0) u(a, b);
          else if (o && isFinite(o.r)) fixed.push({ id: p.id, a, b, r: o.r, kind: "clips" });
        }
      });
      const res = { short: false, bulbs: {}, clips: {}, leds: {}, reversed: {}, buzzers: {}, meters: {}, motors: {}, bells: {}, coils: {}, clipsHeld: {},
                    maxB: 0, power: 0, activeNets: new Set(), find: f };
      this.parts.forEach(p => {
        const ty = p.type;
        if (ty === "bulb") res.bulbs[p.id] = 0; if (ty === "clips") res.clips[p.id] = 0;
        if (ty === "led") res.leds[p.id] = 0; if (ty === "buzzer") res.buzzers[p.id] = 0;
        if (METER[ty]) res.meters[p.id] = 0; if (ty === "motor") res.motors[p.id] = 0;
        if (ty === "bell") res.bells[p.id] = 0; if (ty === "coil") { res.coils[p.id] = 0; res.clipsHeld[p.id] = 0; }
      });
      if (!src) return res;
      // the source: a battery (1.5 V per cell), a solar panel (light) or a crank (speed); solar and crank are weak (internal resistance)
      const VS = this.nominal || (src.type === "battery" ? 1.5 * (src.cells || 1) : src.volts || 3);
      const E = src.type === "battery" ? (this.nominal ? 1.5 * (src.cells || 1) / this.nominal : 1) : lv(src.id) * (src.max || 1);
      const rint = src.type === "battery" ? 0 : src.type === "solar" ? 1.2 : 0.4;
      const P = f(`${src.id}.p`), N = f(`${src.id}.n`);
      if (P === N) { if (!rint) res.short = true; return res; }

      const SRC = "@src";
      const nets = [...new Set(this.termIds().map(f))].filter(n => n !== N && (rint || n !== P));
      const idx = new Map(nets.map((n, i) => [n, i]));
      const m = nets.length;
      const known = n => (n === SRC ? E : n === N ? 0 : !rint && n === P ? E : null);
      const net = x => (x === SRC ? SRC : f(x));
      if (rint) fixed.push({ id: "@int", a: SRC, b: `${src.id}.p`, r: rint, kind: "int" });
      const nodal = list => {
        const A = Array.from({ length: m }, (_, i) => { const r = new Array(m).fill(0); r[i] = 1e-9; return r; });
        const z = new Array(m).fill(0);
        list.forEach(r => {
          const na = net(r.a), nb = net(r.b), g = 1 / r.r;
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
        const back = leds.filter(r => volt(net(r.a)) - volt(net(r.b)) < LED_MIN);
        if (!back.length) break;
        back.forEach(r => { if (volt(net(r.a)) - volt(net(r.b)) < -1e-6) res.reversed[r.id] = true; });
        leds = leds.filter(r => !back.includes(r));
      }
      let over = false;
      fixed.concat(leds).forEach(r => {
        const d = volt(net(r.a)) - volt(net(r.b)), I = d / r.r, pw = d * d / r.r;
        if (Math.abs(I) > 20) over = true; // an ammeter (almost no resistance) straight across the battery
        if (r.kind === "bulb") res.bulbs[r.id] = pw;
        else if (r.kind === "led") res.leds[r.id] = pw;
        else if (r.kind === "buzzer") res.buzzers[r.id] = pw;
        else if (r.kind === "motor") res.motors[r.id] = I;
        else if (r.kind === "bell") res.bells[r.id] = pw;
        else if (r.kind === "coil") {
          const strength = Math.abs(I) * this.level(r.id) / 20;
          res.coils[r.id] = strength; res.clipsHeld[r.id] = Math.min(10, Math.floor(strength * 4 + 1e-9));
        }
        else if (r.kind === "ameter") res.meters[r.id] = Math.abs(I) * AMPS;
        else if (r.kind === "clips") res.clips[r.id] = Math.abs(I);
        if (Math.abs(I) > 0.01 && r.kind !== "int") { res.activeNets.add(net(r.a)); res.activeNets.add(net(r.b)); }
      });
      if (over) { // a short: nothing works and nothing reads
        ["bulbs", "leds", "buzzers", "meters", "motors", "bells", "coils", "clipsHeld", "clips"].forEach(g => Object.keys(res[g]).forEach(k => { res[g][k] = 0; }));
        return Object.assign(res, { short: true, activeNets: new Set(), maxB: 0, power: 0 });
      }
      this.parts.forEach(p => { if (p.type === "vmeter") res.meters[p.id] = (volt(f(`${p.id}.a`)) - volt(f(`${p.id}.b`))) * VS; });
      // an LED that is the right way round but still dark isn't "reversed"
      Object.keys(res.reversed).forEach(id => { if (res.leds[id] > LIT) delete res.reversed[id]; });
      res.maxB = Math.max(0, ...Object.values(res.bulbs));
      res.power = Math.max(res.maxB, ...Object.values(res.leds), ...Object.values(res.buzzers), ...Object.values(res.bells),
        ...Object.values(res.motors).map(Math.abs));
      return res;
    }
  }
  /* a short "bzz-bzz" when a buzzer starts */
  function buzz() { [0, .16, .32].forEach(w => Quest.Sfx.tone(196, .12, "square", .07, w)); }
  CircuitBoard.LIT = LIT;
  window.CircuitBoard = CircuitBoard;
})();
