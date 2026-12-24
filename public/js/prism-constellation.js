(() => {
  const old = document.getElementById("prism-3d-canvas"); if (old) old.remove();
  const oldPill = document.getElementById("prism-scroll-pill"); if (oldPill) oldPill.remove();

  const c = document.createElement("canvas");
  c.id = "prism-3d-canvas";
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:block!important;";
  document.body.prepend(c);
  const ctx = c.getContext("2d");

  const pill = document.createElement("div");
  pill.id = "prism-scroll-pill";
  pill.style.cssText = "position:fixed;right:22px;bottom:22px;z-index:50;background:rgba(11,13,19,0.88);backdrop-filter:blur(14px);border:1px solid rgba(139, 92, 246,0.35);border-radius:12px;padding:11px 15px;max-width:285px;pointer-events:none;box-shadow:0 10px 30px rgba(0,0,0,0.5);";
  document.body.appendChild(pill);

  const stages = [
    { tag: "NORTHSTAR PULSE • 14ms", text: "Shard telemetry healthy • Quarantine & AutoMod armed.", col: "#38BDF8", amp: 46 },
    { tag: "ROBLOX SYNC • /verify", text: "Live group rank verification & ER:LC shift management.", col: "#38BDF8", amp: 62 },
    { tag: "ECONOMY • /expedition", text: "11 mini-games, daily streaks, auctions & crew banks.", col: "#38BDF8", amp: 54 },
    { tag: "PRISM PREMIUM • CUSTOM", text: "Per-server bot profile, anti-nuke & visual rule builder.", col: "#38BDF8", amp: 70 }
  ];

  let w, h, scrollY = 0, t = 0, lastIdx = -1;
  const resize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
  window.addEventListener("resize", resize); resize();
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  function loop() {
    t += 1;
    ctx.clearRect(0, 0, w, h);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
    const progress = Math.min(0.999, Math.max(0, scrollY / maxScroll));
    const idx = Math.floor(progress * stages.length);
    const st = stages[idx];

    if (idx !== lastIdx) {
      lastIdx = idx;
      pill.innerHTML = `<div style="display:flex;align-items:center;gap:6px;font-family:monospace;font-size:11px;font-weight:700;color:${st.col};margin-bottom:3px;"><span style="width:7px;height:7px;border-radius:50%;background:${st.col};box-shadow:0 0 8px ${st.col};"></span>${st.tag}</div><div style="font-size:12px;color:#CBD5E1;line-height:1.4;">${st.text}</div>`;
    }

    // Live 3D NorthStar Pulse Wave across lower-right horizon
    const baseY = h * 0.56;
    [
      { col: "rgba(139, 92, 246,0.28)", w: 2, phase: 0, scale: 1 },
      { col: "rgba(56,189,248,0.22)", w: 1.4, phase: 1.4, scale: 0.72 }
    ].forEach(line => {
      ctx.strokeStyle = line.col;
      ctx.lineWidth = line.w;
      ctx.beginPath();
      for (let x = w * 0.35; x <= w; x += 8) {
        const norm = (x - w * 0.35) / (w * 0.65);
        const envelope = Math.sin(norm * Math.PI);
        const pulse = Math.sin(x * 0.022 - t * 0.055 + line.phase) * Math.cos(x * 0.008 + t * 0.02);
        const y = baseY + pulse * st.amp * line.scale * envelope;
        if (x === w * 0.35) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    requestAnimationFrame(loop);
  }
  loop();
})();
