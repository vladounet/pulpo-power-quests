/* Wonderfull Quests — declarative missions.
   One page (courses/<id>/mission.html?m=<mission>) renders any mission described in
   courses/<id>/missions/<mission>.js:

   Quest.mission({
     id: "m05", n: 5,                       // n: number shown as "Mission 5" (kind: "boss" shows "Boss")
     strings: ["m05"],                      // i18n files to load (common is always loaded)
     uses: ["art", "circuit-quest"],        // scripts: course.scripts names or core/widgets/<name>.js
     css: "…",                              // optional styles for this mission's drawings
     art: { hall: ({ lit }) => "<svg…>" },  // optional drawings, by name (else the shared Art registry)
     badge: { art: "<svg inner>", color: "#c4577a", scene: "hall" },
     scenes: [ { type: "story", art: "hall" }, { type: "widget", id: "play", widget: "circuit-quest", config: {…} }, … ],
     widgets: { compare: { mount(el, config, ctx) {…} } },  // optional mission-only widgets (the escape hatch)
     hooks: { … }                           // optional functions widgets can call by name
   });

   Scene types: story, talk, cards, widget, build, mystery, draw, badge.
   Each scene's texts live under its key: <mission>.<id or type> (story uses <mission>.hook), e.g.
   m05.mystery.{h2,intro,q,opts.*,test,answer,fact,star}. Every key a scene needs is listed below.

   Widget contract: { mount(el, config, ctx) → optional { enter(), leave() } }
   ctx: { m, sc, key, el, guide, t, has, k(sub), say(keyOrLines), unlock(), next(), react(name), hooks, art(name, opts) } */
(function () {
  "use strict";
  const Q = window.Quest;
  const { t, i18n, Sfx } = Q;
  let DEF = null;
  Q.mission = def => { DEF = def; };

  const TYPES = {};
  Q.sceneType = (type, impl) => { TYPES[type] = impl; };

  /* ---------- small builders ---------- */
  const label = txt => `<span class="scene-label">${txt}</span>`;
  const row = (next, extra = "", open = false) =>
    `<div class="continue-row">${extra}${next ? `<button class="btn" data-next ${open ? "" : "disabled"}>${t(next)}</button>` : ""}</div>`;
  const opt = (ctx, sub) => (ctx.has(ctx.k(sub)) ? t(ctx.k(sub)) : "");
  const head = (ctx, defLabel) => {
    const sc = ctx.sc;
    const lab = sc.label ? t(sc.label) : ctx.has(ctx.k("label")) ? t(ctx.k("label")) : defLabel;
    const h2 = sc.h2 ? t(sc.h2) : opt(ctx, "h2");
    return label(lab) + (h2 ? `<h2>${h2}</h2>` : "");
  };

  /* ---------- the standard scene types ---------- */

  /* story: the hook. Big title, guide, drawing. Keys: <m>.hook (lines). Config: art, artClass, lines, label, onEnter (hook name) */
  Q.sceneType("story", {
    key: m => m.id,
    render: ctx => `${label(ctx.sc.label ? t(ctx.sc.label) : ctx.missionLabel)}<div class="hero"><div><h1>${ctx.title}</h1>${Q.guideHTML()}</div>
      ${ctx.sc.art ? `<div class="scene-art ${ctx.sc.artClass || ""}">${ctx.art(ctx.sc.art)}</div>` : ""}</div>${row(ctx.sc.next || "btn.ready")}`,
    enter(ctx) {
      if (ctx.sc.onEnter && ctx.hooks[ctx.sc.onEnter]) ctx.hooks[ctx.sc.onEnter](ctx);
      ctx.say(ctx.sc.lines || `${ctx.m.id}.hook`).then(ctx.unlock);
    }
  });

  /* talk: the guide explains, then Continue unlocks. Keys: <key>.lines, optional <key>.panel (HTML shown under the guide) */
  Q.sceneType("talk", {
    render: ctx => `${head(ctx, t("label.learn", { name: ctx.charName }))}${Q.guideHTML()}
      ${ctx.has(ctx.k("panel")) ? `<div class="panel">${t(ctx.k("panel"))}</div>` : ""}${row(ctx.sc.next || "btn.gotIt")}`,
    enter: ctx => ctx.say(ctx.sc.lines || ctx.k("lines")).then(ctx.unlock)
  });

  /* cards: flip cards, Continue unlocks when all are flipped.
     Config: items: [{ id, art }]. Keys: <key>.cards.<id>.{name,nick,back,icon?}, <key>.{intro,tap,flipAll,flipped,done,allMet} */
  Q.sceneType("cards", {
    render: ctx => `${head(ctx, t("label.learn", { name: ctx.charName }))}${Q.guideHTML()}<div class="cards"></div>
      ${row(ctx.sc.next || "btn.gotIt", `<span class="hint">${ctx.has(ctx.k("flipAll")) ? t(ctx.k("flipAll")) : ctx.has(ctx.k("flipped")) ? t(ctx.k("flipped"), { n: 0 }) : ""}</span>`)}`,
    mount(ctx) {
      const items = ctx.sc.items, box = ctx.el.querySelector(".cards"), hint = ctx.el.querySelector(".hint");
      box.innerHTML = items.map(({ id, art }) => {
        const c = t(ctx.k(`cards.${id}`));
        return `<button class="card" type="button" data-id="${id}"><div class="inner">
          <div class="face front">${art ? ctx.art(art) : c.icon ? `<div class="card-icon">${c.icon}</div>` : ""}<h3>${c.name}</h3><small>${c.nick ? `“${c.nick}” · ` : ""}${opt(ctx, "tap")}</small></div>
          <div class="face back"><h3>${c.icon ? `${c.icon} ${c.name}` : c.nick || c.name}</h3><div>${c.back}</div></div></div></button>`;
      }).join("");
      const flipped = new Set();
      box.addEventListener("click", e => {
        const c = e.target.closest(".card"); if (!c) return;
        c.classList.toggle("flipped"); Sfx.pop();
        if (flipped.has(c.dataset.id)) return;
        flipped.add(c.dataset.id);
        const all = flipped.size === items.length;
        hint.textContent = all ? opt(ctx, "done") : ctx.has(ctx.k("flipped")) ? t(ctx.k("flipped"), { n: flipped.size }) : "";
        if (all) { ctx.unlock(); if (ctx.has(ctx.k("allMet"))) ctx.say(ctx.k("allMet")); }
      });
    },
    enter: ctx => ctx.say(ctx.k("intro"))
  });

  /* widget: hosts any interactive piece. Config: widget (name), config (passed to mount).
     Keys: <key>.intro is said on enter unless the widget has its own enter(). */
  Q.sceneType("widget", {
    key: (m, sc) => `${m.id}.${sc.id || sc.widget}`,
    render: ctx => `${head(ctx, t("label.play"))}${ctx.sc.guide === false ? "" : Q.guideHTML()}<div class="scene-body"></div>${row(ctx.sc.next || "btn.realKit", "", ctx.sc.open)}`,
    mount(ctx) {
      const name = ctx.sc.widget;
      const w = (ctx.m.widgets && ctx.m.widgets[name]) || Q.widgets[name];
      if (!w) { console.error("[scenes] unknown widget", name); ctx.api = {}; return; }
      ctx.api = w.mount(ctx.el.querySelector(".scene-body"), ctx.sc.config || {}, ctx) || {};
    },
    enter(ctx) { if (ctx.api.enter) ctx.api.enter(); else if (ctx.has(ctx.k("intro"))) ctx.say(ctx.k("intro")); },
    leave(ctx) { if (ctx.api && ctx.api.leave) ctx.api.leave(); }
  });

  /* build: the real-world activity, a checklist with big tick boxes.
     Keys: <key>.{intro,steps,done}, optional <key>.h2 (else build.title), build.safety (said after the intro),
     build.trouble + build.troubleList (or config trouble: "<key>", or false for none). Config: art (a picture next to the list), safety: false */
  Q.sceneType("build", {
    render(ctx) {
      const sc = ctx.sc;
      const trouble = sc.trouble || "build.troubleList";
      const list = sc.trouble !== false && ctx.has(trouble) ? `<details class="trouble"><summary>${t("build.trouble")}</summary><ul>${t(trouble).map(x => `<li>${x}</li>`).join("")}</ul></details>` : "";
      const h2 = ctx.has(ctx.k("h2")) ? t(ctx.k("h2")) : ctx.has("build.title") ? t("build.title") : "";
      return `${label(sc.label ? t(sc.label) : t("label.build"))}${h2 ? `<h2>${h2}</h2>` : ""}${Q.guideHTML()}
        <div class="${sc.art ? "build-grid" : ""}"><div class="panel"><ul class="checklist"></ul>${list}</div>
        ${sc.art ? `<div class="panel mini">${ctx.art(sc.art)}</div>` : ""}</div>
        ${row(sc.next || "btn.itWorks", `<button class="skip" type="button">${t("btn.skipKit")}</button>`)}`;
    },
    mount(ctx) {
      Q.checklist(ctx.el.querySelector(".checklist"), t(ctx.k("steps")), () => {
        ctx.unlock(); Sfx.ding(); ctx.react("jump"); ctx.say(ctx.k("done"));
      });
      ctx.el.querySelector(".skip").onclick = () => { ctx.unlock(); ctx.next(); };
    },
    enter(ctx) {
      const lines = [].concat(t(ctx.k("intro")));
      if (ctx.sc.safety !== false && ctx.has("build.safety")) lines.push(t("build.safety"));
      ctx.say(lines);
    }
  });

  /* mystery: predict → test → explain.
     Config: opts: [["key", "emoji"], …], correct, art (shown with the answer), delay.
     Keys: <key>.{h2,intro,q,opts.<k>,test,answer}, optional <key>.{fact,star} */
  Q.sceneType("mystery", {
    render: ctx => `${head(ctx, t("label.mystery"))}${Q.guideHTML()}
      <div class="panel"><p class="lead">${t(ctx.k("q"))}</p><div class="opts"></div>
        <div class="reveal test-step"><p class="lead">${t(ctx.k("test"))}</p><button class="btn small show-me" type="button">${t("btn.showMe")}</button></div>
        <div class="reveal answer">${ctx.sc.art ? `<div class="reveal-art">${ctx.art(ctx.sc.art)}</div>` : ""}
          <p class="lead">${t(ctx.k("answer"))}</p>
          ${ctx.has(ctx.k("fact")) ? `<div class="fact">${t(ctx.k("fact"))}</div>` : ""}
          ${ctx.has(ctx.k("star")) ? `<div class="star-moment"><span class="s">★</span><span>${t(ctx.k("star"))}</span></div>` : ""}
        </div></div>${row(ctx.sc.next || "btn.drawTime")}`,
    mount(ctx) {
      const sc = ctx.sc;
      Q.mystery({
        scene: ctx.el, prefix: ctx.key, opts: sc.opts, correct: sc.correct, guide: ctx.guide, delay: sc.delay,
        onReveal: () => { if (sc.onReveal && ctx.hooks[sc.onReveal]) ctx.hooks[sc.onReveal](ctx); },
        onDone: ctx.unlock
      });
    },
    enter: ctx => ctx.say(ctx.k("intro"))
  });

  /* draw: the drawing pad. Config: stamps (Art names), strokes (to unlock, default 8). Keys: <key>.{h2,intro,check,nice,file} */
  Q.sceneType("draw", {
    render: ctx => `${head(ctx, t("label.draw"))}${Q.guideHTML()}<div class="pad"></div>
      ${row(ctx.sc.next || "btn.finish", `<button class="skip" type="button">${t("btn.skipDraw")}</button>`)}`,
    mount(ctx) {
      new window.DrawPad(ctx.el.querySelector(".pad"), {
        stamps: ctx.sc.stamps || [], checklist: ctx.has(ctx.k("check")) ? t(ctx.k("check")) : [], file: t(ctx.k("file")),
        caption: t("draw.caption", { mission: `${ctx.missionLabel} · ${ctx.title}`, course: t(Q.conf.title || "game.title") }),
        onProgress(n) { if (n === (ctx.sc.strokes || 8)) { ctx.unlock(); ctx.say(ctx.k("nice")); } }
      });
      ctx.el.querySelector(".skip").onclick = () => { ctx.unlock(); ctx.next(); };
    },
    enter: ctx => ctx.say(ctx.k("intro"))
  });

  /* badge: the reward. Mission config badge: { art: "<svg inner>", color, scene: "<art name>" (drawn with { lit: true }) }.
     Keys: <m>.badge.{h1,name,lines} */
  Q.sceneType("badge", {
    key: m => `${m.id}.badge`,
    render: ctx => `<div class="badge-wrap">${label(t("label.complete"))}<h1>${t(ctx.k("h1"))}</h1><div class="badge-slot"></div>${Q.guideHTML()}
      <div class="badge-row"><a class="btn" href="index.html">${t("btn.backMap")}</a>
      <button class="btn ghost" type="button" data-again>${t("btn.again")}</button></div></div>`,
    mount(ctx) { ctx.el.querySelector("[data-again]").onclick = () => location.reload(); },
    enter(ctx) {
      const b = ctx.m.badge || {};
      Q.Progress.complete(ctx.m.id);
      ctx.el.querySelector(".badge-slot").innerHTML = Q.badgeSVG(typeof b.art === "function" ? b.art() : (b.art || ""), t(ctx.k("name")), b.color) +
        (b.scene ? `<div class="badge-scene">${ctx.art(b.scene, { lit: true })}</div>` : "");
      Sfx.win(); Q.confetti();
      ctx.say(ctx.k("lines"));
    }
  });

  /* ---------- page ---------- */
  function notFound() {
    document.querySelector("main").innerHTML = `<p class="load-error">${t("nav.notFound")}<br><br><a class="btn" href="index.html">${t("btn.backMap")}</a></p>`;
  }

  Q.play = async function () {
    const id = new URLSearchParams(location.search).get("m") || "";
    const ok = /^[a-z0-9_-]+$/i.test(id) && await Q.loadScript(`missions/${id}.js`) && DEF && DEF.id === id;
    if (!ok) { await Q.ready([], { back: "index.html" }); notFound(); return; }
    const m = DEF;
    const uses = new Set(m.uses || []);
    if (m.scenes.some(s => s.type === "draw")) uses.add("drawpad");
    await Q.ready(m.strings || [m.id], { title: `${m.id}.pageTitle`, back: "index.html", dots: true, scripts: [...uses] });

    if (m.css) { const st = document.createElement("style"); st.textContent = m.css; document.head.appendChild(st); }
    const title = t(`missions.${m.id}.title`);
    const missionLabel = m.kind ? t("map." + m.kind) : t("label.mission", { n: m.n });
    document.getElementById("top-title").textContent = `${missionLabel} · ${title}`;
    const charName = (Q.Character.get() || {}).name || "";
    const art = (name, opts = {}) => {
      if (m.art && m.art[name]) return m.art[name](opts);
      if (Q.Art.has(name)) return Q.Art.svg(name);
      console.warn("[scenes] unknown art", name); return "";
    };

    const main = document.querySelector("main");
    const ctxs = [], seen = {};
    let flow = null;
    m.scenes.forEach(sc => {
      const type = TYPES[sc.type];
      if (!type) throw new Error(`[scenes] unknown scene type "${sc.type}" in ${m.id}`);
      let sid = "s-" + (sc.id || sc.type);
      if (seen[sid]) sid += "-" + (++seen[sid]); else seen[sid] = 1;
      const key = sc.key || (type.key ? type.key(m, sc) : `${m.id}.${sc.id || sc.type}`);
      const el = document.createElement("section");
      el.className = "scene"; el.id = sid;
      main.appendChild(el);
      const ctx = {
        m, sc, key, el, title, missionLabel, charName, art, t,
        hooks: m.hooks || {},
        has: k => i18n.has(k),
        k: sub => `${key}.${sub}`,
        /* a key (own scene key first), lines, or a literal string */
        say(x, vars) {
          if (!ctx.guide) return Promise.resolve();
          if (typeof x === "string" && i18n.has(x)) x = t(x, vars);
          else if (typeof x === "string" && i18n.has(`${key}.${x}`)) x = t(`${key}.${x}`, vars);
          return ctx.guide.say(x);
        },
        unlock: () => flow.unlock(sid),
        next: () => flow.next(),
        react: name => ctx.guide && ctx.guide.react(name)
      };
      el.innerHTML = type.render(ctx);
      const g = el.querySelector(".guide");
      if (g) ctx.guide = new Q.Guide(g);
      ctxs.push([sid, ctx, type]);
    });
    ctxs.forEach(([, ctx, type]) => { if (type.mount) type.mount(ctx); });

    const handlers = {};
    ctxs.forEach(([sid, ctx, type]) => { handlers[sid] = () => type.enter && type.enter(ctx); });
    handlers.leave = el => { const c = ctxs.find(([sid]) => sid === el.id); if (c && c[2].leave) c[2].leave(c[1]); };
    flow = new Q.Flow(main.querySelectorAll(".scene"), document.getElementById("dots"), handlers, m.id);
    Q.flow = flow;
    flow.go(0);
  };
})();
