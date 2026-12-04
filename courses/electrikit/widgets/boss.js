/* Pulpo's Power Quests — boss widgets (Zone bosses: b1 lighthouse, b2 traffic light).
   "boss-brief": the goals with their hints and how stars work.
     config: { goals: [{ key }] }   goal key → { icon, t, hint }.  Keys: <key>.{intro,stars}
   "boss": a free circuit board, a live goal checklist and hint stars. No levels, no step-by-step help.
     config: { parts, width, height, load, help: [keys], goals: [{ key, check: hook }],
               lit: hook (s, board, api) → the lamps really glow now, closeit: key, advise: hook (s, board, api, reason),
               win: [keys | { t: key, mood }], hints: key (array), stars: 3,
               tray: { part, items: [{ k, icon, r }], label, names } }
     Keys: <key>.{intro,goalsTitle,hint,hints,win}. Goal hooks: (board, api) → bool. The star count goes to ctx.m.stars. */
(function () {
  "use strict";
      /* the briefing: the boss goals with their hints, and how stars work. Continue unlocks after the intro.
         config: { goals: [{ key }] }. Keys: <key>.{intro,stars} */
  Quest.widget("boss-brief", {
        mount(el, cfg, ctx) {
          el.innerHTML = `<div class="panel"><ul class="goals">${cfg.goals.map(({ key }) => {
            const g = ctx.t(key);
            return `<li><span class="ic">${g.icon}</span><span>${g.t}<small>${g.hint}</small></span></li>`;
          }).join("")}</ul><div class="stars-note">${ctx.t(ctx.k("stars"))}</div></div>`;
          return { enter: () => ctx.say(ctx.k("intro")).then(ctx.unlock) };
        }
  });

      /* the boss quest: a free circuit board, a live goals checklist and hint stars. No levels, no step-by-step help.
         Wins when every goal check passes AND the lit hook says the lamps really glow now. */
  Quest.widget("boss", {
        mount(el, cfg, ctx) {
          const { t, Sfx } = Quest;
          const goals = cfg.goals.map(g => ({ check: g.check, text: t(g.key) }));
          const hints = t(cfg.hints || ctx.k("hints"));
          const tray = cfg.tray;
          const label = ctx.el.querySelector(".scene-label");
          if (label) label.classList.add("boss-label");
          el.innerHTML = `<div class="boss-grid">
            <div>
              ${tray ? `<div class="trayb"><strong>${t(tray.label || ctx.k("tray"))}</strong>${tray.items.map(o =>
                `<button class="obj-btn" type="button" data-k="${o.k}"><span class="e">${o.icon}</span>${t(`${tray.names || ctx.k("objects")}.${o.k}`)}</button>`).join("")}</div>` : ""}
              <div class="sim"><svg></svg></div>
              <p class="sim-help">${(cfg.help || ["sim.help"]).map(k => t(k)).join(" ")}</p>
            </div>
            <div class="panel">
              <h3>${t(ctx.k("goalsTitle"))}</h3>
              <div class="starbar"></div>
              <ul class="goals"></ul>
              <div class="sim-tools">
                <button class="btn small" data-act="hint" type="button">${t(ctx.k("hint"))}</button>
                <button class="btn small ghost" data-act="reset" type="button">${t("btn.reset")}</button>
              </div>
            </div>
          </div>`;
          const start = cfg.stars || 3;
          let hintsUsed = 0, won = false, last = "";
          const say = key => { if (key === last) return; last = key; ctx.say(key); };
          const api = { say, ctx };
          const hook = name => ctx.hooks[name] || (() => true);
          const paintStars = () => {
            ctx.m.stars = Math.max(1, start - hintsUsed); // read by the badge
            el.querySelector(".starbar").textContent = "⭐".repeat(ctx.m.stars);
          };
          /* win lines: keys (a key may hold several lines) or { t: key, mood } */
          const winLines = () => [].concat(...[].concat(cfg.win || ctx.k("win")).map(x => typeof x === "string" ? t(x) : [].concat(t(x.t)).map(l => (typeof l === "string" ? { t: l, mood: x.mood } : l))));

          const board = new CircuitBoard(el.querySelector("svg"), {
            parts: cfg.parts.map(p => (p.labelKey ? Object.assign({}, p, { label: t(p.labelKey) }) : p)),
            width: cfg.width, height: cfg.height, nominal: cfg.nominal,
            onChange(s, reason) {
              const met = goals.map(g => !!hook(g.check)(board, api));
              el.querySelector(".goals").innerHTML = goals.map(({ text }, i) =>
                `<li class="${met[i] ? "ok" : ""}"><span class="ic">${text.icon}</span><span>${text.t}</span><span class="chk">${met[i] ? "✅" : "⬜"}</span></li>`).join("");
              if (reason === "load" || won) return;
              if (s.short) { ctx.react("shock"); say("sim.short"); return; }
              if (met.every(Boolean)) {
                if (!hook(cfg.lit)(s, board, api)) { say(cfg.closeit || "sim.closeit"); return; }
                won = true; Sfx.win(); ctx.react("jump"); Quest.confetti();
                ctx.say(winLines()); ctx.unlock(); return;
              }
              if (cfg.advise && ctx.hooks[cfg.advise]) ctx.hooks[cfg.advise](s, board, api, reason);
            }
          });
          api.board = board;

          if (tray) el.querySelector(".trayb").addEventListener("click", e => {
            const b = e.target.closest(".obj-btn"); if (!b) return;
            el.querySelectorAll(".obj-btn").forEach(x => x.classList.toggle("on", x === b));
            last = ""; Sfx.snap(); board.setObject(tray.part, tray.items.find(o => o.k === b.dataset.k));
          });
          el.querySelector('[data-act="hint"]').onclick = () => {
            if (hintsUsed < hints.length) { ctx.say(hints[hintsUsed]); hintsUsed++; paintStars(); Sfx.pop(); last = "hint"; }
            else ctx.say(hints[hints.length - 1]);
          };
          el.querySelector('[data-act="reset"]').onclick = () => {
            Sfx.click(); won = false; last = "";
            el.querySelectorAll(".obj-btn").forEach(x => x.classList.remove("on"));
            board.load(cfg.load || {});
          };
          board.load(cfg.load || {});
          paintStars();
          return { board }; // no enter(): the scene says <key>.intro
        }
  });
})();
