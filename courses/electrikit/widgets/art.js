/* Pulpo's Power Quests — drawings for this course: kit-part pictures, circuit symbols, symbol diagrams.
   Added to the core Art registry (Quest.Art), so the drawing pad and every scene can use them.
   Every drawing lives in a 140×110 box. Symbols have their two ends at (10,55) and (130,55). */
(function () {
  "use strict";
  const INK = `stroke="#1d2b3a" stroke-width="4" stroke-linecap="round" fill="none"`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#1d2b3a"/>`;

  const ART = {
    /* --- pictures of the real kit parts --- */
    "pic.battery": `<rect x="20" y="35" width="90" height="40" rx="8" fill="#2d3540"/><rect x="20" y="35" width="42" height="40" rx="8" fill="#f6b90b"/><rect x="110" y="47" width="8" height="16" rx="2" fill="#9aa3ad"/><text x="86" y="63" fill="#fff" font-family="Baloo 2, sans-serif" font-weight="800" font-size="20">+</text><text x="30" y="63" fill="#2d3540" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">−</text>`,
    "pic.wire": `<path d="M10 80 C40 10, 90 110, 130 40" fill="none" stroke="#e23b3b" stroke-width="8" stroke-linecap="round"/><path d="M126 44 l10 -12 l6 6 l-10 12z" fill="#9aa3ad"/><path d="M14 76 l-10 12 l6 6 l10 -12z" fill="#9aa3ad"/>`,
    "pic.bulb": `<circle cx="70" cy="45" r="30" fill="#ffe46b" stroke="#d99a00" stroke-width="3"/><path d="M60 58 q5 -20 10 -6 q5 -20 10 6" fill="none" stroke="#7a6a50" stroke-width="2.5"/><rect x="56" y="74" width="28" height="20" rx="3" fill="#9aa3ad"/><path d="M28 20 l10 8 M112 20 l-10 8 M20 50 h10 M110 50 h10" stroke="#f6b90b" stroke-width="4" stroke-linecap="round"/>`,
    "pic.bulbOff": `<circle cx="70" cy="45" r="30" fill="#e9eff4" stroke="#b7c2cc" stroke-width="3"/><path d="M60 58 q5 -20 10 -6 q5 -20 10 6" fill="none" stroke="#7a6a50" stroke-width="2.5"/><rect x="56" y="74" width="28" height="20" rx="3" fill="#9aa3ad"/>`,
    "pic.switch": `<rect x="10" y="70" width="120" height="22" rx="6" fill="#8fdc6a"/><circle cx="30" cy="70" r="8" fill="#e23b3b"/><circle cx="110" cy="70" r="8" fill="#23262b"/><path d="M30 64 L95 26" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/><circle cx="97" cy="25" r="8" fill="#e23b3b"/>`,
    "pic.switchClosed": `<rect x="10" y="70" width="120" height="22" rx="6" fill="#8fdc6a"/><circle cx="30" cy="70" r="8" fill="#e23b3b"/><circle cx="110" cy="70" r="8" fill="#23262b"/><rect x="96" y="52" width="12" height="16" rx="2" fill="#c3cbd3"/><path d="M30 62 L112 60" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/><circle cx="118" cy="59" r="8" fill="#e23b3b"/>`,
    "pic.plus": `<circle cx="70" cy="55" r="34" fill="#e23b3b"/><path d="M50 55 H90 M70 35 V75" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,
    "pic.minus": `<circle cx="70" cy="55" r="34" fill="#3f7fd9"/><path d="M50 55 H90" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,
    "pic.rod": `<rect x="8" y="44" width="124" height="22" rx="11" fill="#23262b" transform="rotate(-20 70 55)"/>`,
    "pic.arrow": `<path d="M20 55 H100" stroke="#e23b3b" stroke-width="9" stroke-linecap="round"/><path d="M122 55 L94 36 V74Z" fill="#e23b3b"/>`,

    /* --- zone 2 parts --- */
    "pic.led": `<path d="M60 70 V100 M80 70 V92" stroke="#9aa3ad" stroke-width="5" stroke-linecap="round"/><path d="M48 70 V38 a22 22 0 0 1 44 0 V70 Z" fill="#ff6b5e" stroke="#c0392b" stroke-width="3"/><rect x="44" y="66" width="52" height="8" rx="3" fill="#ffb3a8"/><path d="M20 20 l12 10 M120 20 l-12 10 M10 50 h14 M116 50 h14" stroke="#ff6b5e" stroke-width="4" stroke-linecap="round"/><text x="52" y="106" font-family="Baloo 2, sans-serif" font-weight="800" font-size="14" fill="#e23b3b">+</text>`,
    "pic.buzzer": `<rect x="36" y="30" width="68" height="56" rx="12" fill="#23262b"/><circle cx="70" cy="58" r="13" fill="#3a3f47"/><circle cx="70" cy="58" r="4" fill="#111"/><path d="M114 40 q10 18 0 36 M124 32 q16 26 0 52 M26 40 q-10 18 0 36 M16 32 q-16 26 0 52" stroke="#f6b90b" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    "pic.magnet": `<path d="M30 20 h30 v40 a10 10 0 0 0 20 0 v-40 h30 v40 a40 40 0 0 1 -80 0z" fill="#e23b3b"/><rect x="30" y="20" width="30" height="16" fill="#c3cbd3"/><rect x="80" y="20" width="30" height="16" fill="#c3cbd3"/><text x="45" y="33" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="13" fill="#1d2b3a">N</text><text x="95" y="33" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="13" fill="#1d2b3a">S</text>`,
    "pic.reed": `<rect x="18" y="40" width="104" height="30" rx="15" fill="#dff3ff" stroke="#9cc1d8" stroke-width="3"/><path d="M4 55 H66 M136 55 H74" stroke="#7a6a50" stroke-width="5" stroke-linecap="round"/><rect x="40" y="6" width="30" height="20" rx="3" fill="#e23b3b"/><rect x="70" y="6" width="30" height="20" rx="3" fill="#3f7fd9"/><path d="M70 30 v6" stroke="#f6b90b" stroke-width="4" stroke-linecap="round"/>`,
    "pic.lemon": `<ellipse cx="66" cy="62" rx="46" ry="34" fill="#ffe14d" stroke="#e0b800" stroke-width="3"/><path d="M110 58 q12 -4 14 4 q-8 6 -14 0z" fill="#ffe14d" stroke="#e0b800" stroke-width="3"/><ellipse cx="52" cy="50" rx="12" ry="6" fill="#fff6a8" opacity=".8"/><rect x="44" y="14" width="10" height="44" rx="2" fill="#d9822b"/><rect x="80" y="14" width="10" height="44" rx="2" fill="#a8b3bd"/>`,
    "pic.copper": `<rect x="56" y="10" width="28" height="90" rx="4" fill="#d9822b" stroke="#a35a18" stroke-width="3"/><path d="M62 20 v70" stroke="#f3b27a" stroke-width="4"/><text x="70" y="62" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22" fill="#fff">+</text>`,
    "pic.zinc": `<rect x="56" y="10" width="28" height="90" rx="4" fill="#a8b3bd" stroke="#6d7781" stroke-width="3"/><path d="M62 20 v70" stroke="#dde3e8" stroke-width="4"/><text x="70" y="62" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="24" fill="#fff">−</text>`,
    "pic.stairs": `<path d="M10 100 H40 V80 H65 V60 H90 V40 H115 V20 H130" fill="none" stroke="#8a5a2b" stroke-width="8" stroke-linejoin="round"/><circle cx="25" cy="70" r="8" fill="#f6b90b"/><circle cx="118" cy="8" r="0"/><rect x="18" y="58" width="14" height="14" rx="3" fill="#8fdc6a"/><rect x="108" y="2" width="14" height="14" rx="3" fill="#8fdc6a"/>`,
    "sym.led": `<path d="M10 55 H50 M90 55 H130" ${INK}/><path d="M50 32 V78 L88 55 Z" ${INK}/><path d="M90 32 V78" ${INK}/><path d="M84 26 l14 -14 M96 34 l14 -14" stroke="#e23b3b" stroke-width="4" stroke-linecap="round"/><path d="M98 12 h-8 M98 12 v8 M110 20 h-8 M110 20 v8" stroke="#e23b3b" stroke-width="3"/>`,
    "sym.buzzer": `<path d="M10 55 H50 M90 55 H130" ${INK}/><path d="M50 55 V40 a20 20 0 0 1 40 0 V55" ${INK}/><path d="M50 40 H90" ${INK}/>`,
    "sym.switch2": `<path d="M10 55 H44 M44 55 L92 28 M98 28 H130 M98 82 H130" ${INK}/>${dot(44, 55)}${dot(98, 28)}${dot(98, 82)}`,

    /* --- circuit symbols (the "secret code") --- */
    "sym.battery": `<path d="M10 55 H58 M74 55 H130" ${INK}/><path d="M58 25 V85" ${INK}/><path d="M74 40 V70" stroke="#1d2b3a" stroke-width="10" stroke-linecap="butt"/><text x="40" y="26" fill="#e23b3b" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">+</text><text x="84" y="34" fill="#1d2b3a" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">−</text>`,
    "sym.lamp": `<path d="M10 55 H42 M98 55 H130" ${INK}/><circle cx="70" cy="55" r="28" ${INK}/><path d="M50 35 L90 75 M90 35 L50 75" ${INK}/>`,
    "sym.switchOpen": `<path d="M10 55 H44 M96 55 H130 M44 55 L90 26" ${INK}/>${dot(44, 55)}${dot(96, 55)}`,
    "sym.switchClosed": `<path d="M10 55 H130" ${INK}/>${dot(44, 55)}${dot(96, 55)}`,
    "sym.wire": `<path d="M10 55 H130" ${INK}/>`
  };

  /* A symbol circuit drawn as a rectangle loop.
     spec: { top: ["sym.switchOpen","sym.lamp"], bottom: ["sym.battery"], gap: "right"|"left"|null } */
  function diagram(spec) {
    const L = 40, R = 260, T = 40, B = 170, W = 60;
    let out = "";
    function side(list, y) {
      const n = list.length, span = R - L, space = (span - W * n) / (n + 1);
      let x = L;
      list.forEach(name => {
        const x0 = x + space;
        out += `<path d="M${x} ${y} H${x0}" ${INK}/>`;
        out += `<g transform="translate(${x0 - 5} ${y - 27.5}) scale(.5)">${ART[name]}</g>`;
        x = x0 + W;
      });
      out += `<path d="M${x} ${y} H${R}" ${INK}/>`;
    }
    side(spec.top || [], T);
    side(spec.bottom || [], B);
    const vert = (x, gap) => gap
      ? `<path d="M${x} ${T} V90 M${x} 120 V${B}" ${INK}/>${dot(x, 90)}${dot(x, 120)}`
      : `<path d="M${x} ${T} V${B}" ${INK}/>`;
    out += vert(L, spec.gap === "left") + vert(R, spec.gap === "right");
    return `<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg" role="img">${out}</svg>`;
  }

  Quest.Art.add(ART);
  Quest.Art.diagram = diagram;
})();
