/* Pulpo's Power Quests — drawing pad with colours, pens, stamps (from Art), undo, save as PNG.
   new DrawPad(mountEl, { stamps: ["pic.battery", "sym.lamp", ...], checklist: [...], file: "name.png",
                          caption: "Mission 2 · First Light", onProgress(strokeCount) {} }) */
(function () {
  "use strict";
  const t = (k, v) => Quest.t(k, v);
  const COLORS = ["#1d2b3a", "#e23b3b", "#f6b90b", "#3fa9f5", "#2f9e5f", "#8a5a2b"];

  class DrawPad {
    constructor(mount, opts) {
      this.opts = opts; this.strokes = 0; this.history = [];
      this.color = COLORS[0]; this.size = 6; this.tool = "pen";
      mount.innerHTML = `
        <div class="draw-layout">
          <div>
            <div class="canvas-wrap"><canvas width="900" height="580" aria-label="${t("draw.padAria")}"></canvas></div>
            <ul class="draw-check">${(opts.checklist || []).map(c => `<li>${c}</li>`).join("")}</ul>
          </div>
          <div class="tools">
            <div class="tool-group"><h4>${t("draw.colour")}</h4><div class="tool-row">${COLORS.map((c, i) =>
              `<button class="swatch${i ? "" : " on"}" style="background:${c}" data-c="${c}" type="button" aria-label="${t("draw.colour")} ${i + 1}"></button>`).join("")}</div></div>
            <div class="tool-group"><h4>${t("draw.pen")}</h4><div class="tool-row">${[["thin", 3], ["mid", 6], ["fat", 12], ["eraser", 0]].map(([k, s]) =>
              `<button class="tbtn${s === 6 ? " on" : ""}" data-s="${s}" type="button">${t("draw." + k)}</button>`).join("")}</div></div>
            <div class="tool-group"><h4>${t("draw.stamps")}</h4><div class="tool-row stamps"></div></div>
            <div class="tool-group"><h4>${t("draw.oops")}</h4><div class="tool-row">
              <button class="tbtn" data-act="undo" type="button">${t("draw.undo")}</button>
              <button class="tbtn" data-act="clear" type="button">${t("draw.clear")}</button></div></div>
            <button class="btn small" data-act="save" type="button">${t("draw.save")}</button>
          </div>
        </div>`;
      this.canvas = mount.querySelector("canvas");
      this.ctx = this.canvas.getContext("2d");
      this.ctx.lineCap = "round"; this.ctx.lineJoin = "round";
      this.tools = mount.querySelector(".tools");
      this.stamps = {};
      const row = mount.querySelector(".stamps");
      (opts.stamps || []).forEach(name => {
        const b = document.createElement("button");
        b.className = "tbtn"; b.type = "button"; b.dataset.stamp = name;
        b.innerHTML = `<img alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(Art.svg(name))}">`;
        b.setAttribute("aria-label", t("draw.stampAria"));
        row.appendChild(b);
        Art.image(name).then(img => this.stamps[name] = img);
      });
      this.bind();
    }

    bind() {
      const { canvas, ctx, tools } = this;
      tools.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        const pick = () => tools.querySelectorAll("[data-s],[data-stamp]").forEach(x => x.classList.toggle("on", x === b));
        if (b.dataset.c) { this.color = b.dataset.c; if (this.tool === "eraser") this.tool = "pen"; tools.querySelectorAll(".swatch").forEach(s => s.classList.toggle("on", s === b)); }
        else if (b.dataset.s !== undefined) { const s = +b.dataset.s; this.tool = s ? "pen" : "eraser"; this.size = s || 26; pick(); }
        else if (b.dataset.stamp) { this.tool = "stamp:" + b.dataset.stamp; pick(); Quest.toast(t("draw.placeStamp")); }
        else if (b.dataset.act === "undo") { if (this.history.length) ctx.putImageData(this.history.pop(), 0, 0); }
        else if (b.dataset.act === "clear") { this.snapshot(); ctx.clearRect(0, 0, canvas.width, canvas.height); }
        else if (b.dataset.act === "save") { this.save(); return; }
        Quest.Sfx.click();
      });
      const pos = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height }; };
      let drawing = false, last = null;
      canvas.addEventListener("pointerdown", e => {
        e.preventDefault(); this.snapshot(); const p = pos(e);
        if (this.tool.startsWith("stamp:")) {
          const img = this.stamps[this.tool.slice(6)];
          if (img) ctx.drawImage(img, p.x - 70, p.y - 55, 140, 110);
          Quest.Sfx.pop(); this.mark(); return;
        }
        drawing = true; last = p; canvas.setPointerCapture(e.pointerId);
        ctx.globalCompositeOperation = this.tool === "eraser" ? "destination-out" : "source-over";
        ctx.strokeStyle = this.color; ctx.lineWidth = this.size;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + .1, p.y + .1); ctx.stroke();
      });
      canvas.addEventListener("pointermove", e => {
        if (!drawing) return; const p = pos(e);
        ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p;
      });
      const end = () => { if (drawing) { drawing = false; ctx.globalCompositeOperation = "source-over"; this.mark(); } };
      canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
    }

    snapshot() { this.history.push(this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height)); if (this.history.length > 25) this.history.shift(); }
    mark() { this.strokes++; if (this.opts.onProgress) this.opts.onProgress(this.strokes); }

    save() {
      const out = document.createElement("canvas"); out.width = this.canvas.width; out.height = this.canvas.height;
      const g = out.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, out.width, out.height); g.drawImage(this.canvas, 0, 0);
      g.fillStyle = "#5b6b7c"; g.font = "700 18px Nunito, sans-serif"; g.fillText(this.opts.caption || "", 16, out.height - 14);
      const a = document.createElement("a"); a.download = this.opts.file || "drawing.png"; a.href = out.toDataURL("image/png"); a.click();
      Quest.toast(t("draw.saved"));
    }
  }
  window.DrawPad = DrawPad;
})();
