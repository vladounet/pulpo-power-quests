/* Pulpo's Power Quests — shared drawings: kit-part pictures, circuit symbols, symbol diagrams.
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

    /* --- circuit symbols (the "secret code") --- */
    "sym.battery": `<path d="M10 55 H58 M74 55 H130" ${INK}/><path d="M58 25 V85" ${INK}/><path d="M74 40 V70" stroke="#1d2b3a" stroke-width="10" stroke-linecap="butt"/><text x="40" y="26" fill="#e23b3b" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">+</text><text x="84" y="34" fill="#1d2b3a" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">−</text>`,
    "sym.lamp": `<path d="M10 55 H42 M98 55 H130" ${INK}/><circle cx="70" cy="55" r="28" ${INK}/><path d="M50 35 L90 75 M90 35 L50 75" ${INK}/>`,
    "sym.switchOpen": `<path d="M10 55 H44 M96 55 H130 M44 55 L90 26" ${INK}/>${dot(44, 55)}${dot(96, 55)}`,
    "sym.switchClosed": `<path d="M10 55 H130" ${INK}/>${dot(44, 55)}${dot(96, 55)}`,
    "sym.wire": `<path d="M10 55 H130" ${INK}/>`
  };

  function svg(name, cls = "") {
    return `<svg class="${cls}" viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${ART[name]}</svg>`;
  }

  /* Image objects for canvas stamps */
  const cache = {};
  function image(name) {
    if (!cache[name]) {
      cache[name] = new Promise(res => {
        const img = new Image();
        img.onload = () => res(img); img.onerror = () => res(null);
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(name).replace("<svg ", '<svg width="280" height="220" '));
      });
    }
    return cache[name];
  }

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

  window.Art = { svg, image, diagram, names: Object.keys(ART) };
})();
