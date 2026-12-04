/* Pulpo's Power Quests — "circuit-quest" widget: a circuit board with levels and goals.
   Scene: { type: "widget", id: "play", widget: "circuit-quest", config: {
     parts: [ …CircuitBoard parts… ], width, height, nominal (real volts, see circuit.js),  // a part's labelKey is translated into its label
     help: ["sim.help", "sim.helpSwitch"],          // keys joined under the board
     levels: [{ name: "<key>", intro: "<key>", hint: "<key>", win: "<key>",
                load: { wires, switches, loose },   // the starting board
                parts: [ … ], help: [keys],         // optional: this level's own parts and help line
                check: "hookName" }]                 // mission hook: (state, board, api) → api.win() / api.say(key)
   }}
   The widget handles the rest: short circuits (ink + warning), level buttons, Reset and Hint,
   and unlocking Continue when the last level is won. api: { say(key, vars), win(), level, board, ctx } */
(function () {
  "use strict";
  const { t, Sfx } = Quest;
  const QUIET = new Set(["switch", "bulb", "magnet"]); // toggling these doesn't repeat the same advice

  Quest.widget("circuit-quest", {
    mount(el, cfg, ctx) {
      const levels = cfg.levels;
      el.innerHTML = `
        <div class="sim-head"><span class="level-tag"></span><strong class="level-name"></strong></div>
        <div class="sim"><svg></svg></div>
        <p class="sim-help"></p>
        <div class="sim-tools">
          <button class="btn small ghost" data-act="reset" type="button">${t("btn.reset")}</button>
          <button class="btn small ghost" data-act="hint" type="button">${t("btn.hint")}</button>
          <button class="btn small" data-act="next" type="button" hidden>${t("btn.level2")}</button>
        </div>`;
      const nextBtn = el.querySelector('[data-act="next"]');
      let level = 0, done = false, last = "";
      const say = (key, vars) => { if (key === last) return; last = key; ctx.say(t(key, vars)); };
      const api = {
        get level() { return level + 1; }, ctx,
        say,
        win() {
          if (done) return; done = true;
          const L = levels[level];
          ctx.react("jump");
          if (level < levels.length - 1) { Sfx.ding(); nextBtn.textContent = t("btn.level", { n: level + 2 }); nextBtn.hidden = false; }
          else { Sfx.win(); ctx.unlock(); }
          if (L.win) say(L.win);
        }
      };
      const label = parts => parts.map(p => (p.labelKey ? Object.assign({}, p, { label: t(p.labelKey) }) : p));
      let board = null, boardParts = null;
      /* one board per set of parts (a level can bring its own parts) */
      function makeBoard(parts) {
        if (board && parts === boardParts) return;
        boardParts = parts;
        el.querySelector(".sim").innerHTML = "<svg></svg>";
        board = api.board = new CircuitBoard(el.querySelector(".sim svg"), {
          parts: label(parts), width: cfg.width, height: cfg.height, editable: cfg.editable, nominal: cfg.nominal,
          onChange(s, reason) {
            if (reason === "load") return;
            if (!QUIET.has(reason)) last = "";
            if (s.short) { ctx.react("shock"); say("sim.short"); return; }
            if (done) return;
            const fn = ctx.hooks[levels[level].check];
            if (fn) fn(s, board, api);
          }
        });
      }
      function start(i) {
        level = i; done = false; last = "";
        nextBtn.hidden = true;
        el.querySelector(".level-tag").textContent = t("sim.level", { n: i + 1, m: levels.length });
        el.querySelector(".level-name").textContent = t(levels[i].name);
        el.querySelector(".sim-help").textContent = (levels[i].help || cfg.help || ["sim.help"]).map(k => t(k)).join(" ");
        makeBoard(levels[i].parts || cfg.parts);
        board.load(levels[i].load || {});
        ctx.say(t(levels[i].intro));
      }
      el.querySelector('[data-act="reset"]').onclick = () => { Sfx.click(); start(level); };
      el.querySelector('[data-act="hint"]').onclick = () => { Sfx.click(); last = "hint"; ctx.say(t(levels[level].hint)); };
      nextBtn.onclick = () => { Sfx.click(); start(level + 1); };
      let started = false;
      return { enter() { if (!started) { started = true; start(0); } } };
    }
  });
})();
