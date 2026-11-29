/* Wonderfull Quests — the course map (courses/<id>/index.html).
   Zones and missions come from course.js; texts from the course's common strings:
   map.h1, map.welcome, map.zones[i].{name,sub}, map.hello, map.back, map.parents (optional),
   missions.<id>.{title,topic}. */
(function () {
  "use strict";
  Quest.map = async function () {
    await Quest.ready([], { title: Quest.conf.title || "game.title" });
    const { t, i18n, Progress, Guide } = Quest;
    const C = Quest.conf;
    const main = document.querySelector("main");
    main.innerHTML = `
      <span class="scene-label">${t("map.welcome")}</span>
      <h1>${t("map.h1")}</h1>
      ${Quest.guideHTML()}
      <div class="meter"><b id="count"></b><div class="bar"><div class="fill" id="fill"></div></div></div>
      <div id="zones"></div>
      ${i18n.has("map.parents") ? `<div class="parent-note">${t("map.parents")}</div>` : ""}`;

    const all = C.zones.flatMap(z => z.missions);
    const done = all.filter(m => Progress.isDone(m.id)).length;
    const zones = i18n.raw("map.zones") || [];
    let n = 0;
    document.getElementById("zones").innerHTML = C.zones.map((z, i) => {
      const info = zones[i] || {};
      return `<section class="zone">
        <span class="z-num">${t("map.zone", { n: i + 1 })}</span>
        <h2>${info.name || ""}</h2><p class="sub">${info.sub || ""}</p>
        <div class="path">${z.missions.map(m => {
          if (!m.kind) n++;
          const isDone = Progress.isDone(m.id), href = m.soon ? null : `mission.html?m=${m.id}`;
          const cls = ["node", m.kind ? "boss" : "", isDone ? "done" : href ? "open" : "locked"].join(" ");
          const label = m.kind ? t("map." + m.kind) : t("map.missionN", { n: m.n != null ? m.n : +m.id.replace(/\D/g, "") });
          const tag = isDone ? t("map.lit") : href ? "" : t("map.soon");
          const inner = `<span class="tag">${tag}</span><span class="house" aria-hidden="true">${m.icon || "⭐"}</span><span class="n">${label}</span>
            <span class="t">${t(`missions.${m.id}.title`)}</span><span class="c">${t(`missions.${m.id}.topic`)}</span>`;
          return href ? `<a class="${cls}" href="${href}">${inner}</a>` : `<div class="${cls}" aria-disabled="true">${inner}</div>`;
        }).join("")}</div>
      </section>`;
    }).join("");

    document.getElementById("count").textContent = t("map.count", { n: done, total: all.length });
    requestAnimationFrame(() => document.getElementById("fill").style.width = Math.max(3, done / all.length * 100) + "%");
    new Guide(main.querySelector(".guide")).say(done ? t("map.back", { n: done }) : t("map.hello"));
  };
})();
