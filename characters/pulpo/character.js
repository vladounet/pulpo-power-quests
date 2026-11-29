/* Pulpo, the big yellow octopus guide of Pulpo's Power Quests (drawn from the plush).
   A "svg" character: Quest.character(id, { name, svg() }). Moods are shown by CSS on [data-mood]
   (character.css); reactions: "jump" (celebrate) and "shock" (she squirts ink). */
(function () {
  "use strict";
  let uid = 0;
  function armPaths() {
    // 8 arms fanning out from under the head, tips curling up like the plush
    const out = [];
    const angles = [172, 150, 128, 106, 74, 52, 30, 8];
    angles.forEach((deg, i) => {
      const a = deg * Math.PI / 180;
      const dx = Math.cos(a), dy = Math.sin(a);
      const px = -dy, py = dx;
      const bx = 74 + i * 7.4, by = 116;
      const L = 62 + (i === 0 || i === 7 ? -4 : 0) + (i === 3 || i === 4 ? 10 : 0);
      const w = (i % 2 ? 1 : -1) * 10;
      const c1 = [bx + dx * L * .35 + px * w, by + dy * L * .35 + py * w];
      const c2 = [bx + dx * L * .72 - px * w, by + dy * L * .72 - py * w];
      const e = [bx + dx * L, by + dy * L];
      const curlDir = dx >= 0 ? 1 : -1;
      const tc = [e[0] + dx * 16, e[1] + dy * 10 - 4];
      const tip = [e[0] + dx * 10 - curlDir * 2, e[1] - 12];
      out.push({ d: `M${bx} ${by} C${c1} ${c2} ${e} Q${tc} ${tip}`, bx, by, i });
    });
    return out;
  }

  function svg() {
    const id = "p" + (++uid);
    const arms = armPaths().map(({ d, bx, by, i }) =>
      `<g class="arm" style="transform-origin:${bx}px ${by}px;--w:${i % 2 ? 5 : -5}deg;animation-delay:${(i * .23).toFixed(2)}s">
        <path d="${d}" stroke="#f7e3a8" stroke-width="17" fill="none" stroke-linecap="round"/>
        <path d="${d}" transform="translate(0,-2.5)" stroke="url(#${id}g)" stroke-width="12.5" fill="none" stroke-linecap="round"/>
      </g>`).join("");
    return `
<svg viewBox="0 0 200 190" role="img" aria-label="Pulpo">
  <defs>
    <radialGradient id="${id}g" cx="40%" cy="30%" r="75%">
      <stop offset="0" stop-color="#ffd23a"/><stop offset=".7" stop-color="#f6b90b"/><stop offset="1" stop-color="#d99a00"/>
    </radialGradient>
  </defs>
  <g class="ink">
    <circle cx="100" cy="150" r="26" fill="#2a1747"/><circle cx="74" cy="140" r="16" fill="#3a2160"/>
    <circle cx="128" cy="142" r="18" fill="#2a1747"/><circle cx="104" cy="122" r="14" fill="#3a2160"/>
  </g>
  <g class="body-bob">
    ${arms}
    <ellipse cx="100" cy="104" rx="35" ry="20" fill="url(#${id}g)"/>
    <ellipse cx="100" cy="66" rx="44" ry="49" fill="url(#${id}g)"/>
    <ellipse cx="84" cy="44" rx="11" ry="16" fill="#fff" opacity=".35" transform="rotate(-20 84 44)"/>
    <ellipse cx="73" cy="110" rx="7" ry="4" fill="#ff8a6b" opacity=".45"/>
    <ellipse cx="127" cy="110" rx="7" ry="4" fill="#ff8a6b" opacity=".45"/>
    <g>
      <circle cx="84" cy="98" r="8.5" fill="#fff" stroke="#c98d00" stroke-width="1"/>
      <circle cx="116" cy="98" r="8.5" fill="#fff" stroke="#c98d00" stroke-width="1"/>
      <g class="pupil"><circle cx="85" cy="99" r="4.8" fill="#16161a"/><circle cx="117" cy="99" r="4.8" fill="#16161a"/>
        <circle cx="86.6" cy="97.2" r="1.6" fill="#fff"/><circle cx="118.6" cy="97.2" r="1.6" fill="#fff"/></g>
      <ellipse class="lid" cx="84" cy="98" rx="9" ry="9" fill="#e8a900"/>
      <ellipse class="lid" cx="116" cy="98" rx="9" ry="9" fill="#e8a900"/>
    </g>
    <g fill="none" stroke="#7a3d0c" stroke-width="2.6" stroke-linecap="round">
      <path class="mood m-happy" d="M93 112 Q100 119 107 112"/>
      <ellipse class="mood m-talk" cx="100" cy="114" rx="5" ry="4" fill="#7a2e12" stroke="none"/>
      <g class="mood m-wow"><ellipse cx="100" cy="115" rx="4.5" ry="5.5" fill="#7a2e12" stroke="none"/>
        <path d="M76 84 Q84 79 91 83"/><path d="M109 83 Q116 79 124 84"/></g>
      <g class="mood m-think"><path d="M94 115 q3 -3 6 0 t6 0"/><path d="M108 85 Q116 80 124 85"/></g>
      <g class="mood m-oops"><path d="M93 116 q3.5 -4 7 0 t7 0"/><path d="M138 70 q4 8 0 11 q-4 -3 0 -11" fill="#9fe0ff" stroke="#5bb6e0" stroke-width="1.2"/></g>
      <g class="mood m-proud"><path d="M91 110 Q100 123 109 110 Z" fill="#7a2e12"/><path d="M76 86 Q84 81 91 85"/><path d="M109 85 Q116 81 124 86"/></g>
    </g>
  </g>
</svg>`;
  }


  Quest.character("pulpo", { name: "Pulpo", kind: "svg", svg });
})();
