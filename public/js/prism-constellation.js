(() => {
  const old = document.getElementById("prism-3d-canvas");
  if (old) old.remove();
  const oldPill = document.getElementById("prism-scroll-pill");
  if (oldPill) oldPill.remove();

  const c = document.createElement("canvas");
  c.id = "prism-3d-canvas";
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:block!important;";
  document.body.prepend(c);
  const ctx = c.getContext("2d");

  const pill = document.createElement("div");
  pill.id = "prism-scroll-pill";
  pill.style.cssText = "position:fixed;right:22px;bottom:22px;z-index:50;background:rgba(11,13,20,0.82);backdrop-filter:blur(14px);border:1px solid rgba(139,92,246,0.35);border-radius:12px;padding:10px 14px;max-width:270px;pointer-events:none;box-shadow:0 8px 28px rgba(0,0,0,0.45);transition:all 0.25s ease;";
  document.body.appendChild(pill);

  const stages = [
    { tag: "SECURITY • /quarantine", text: "Isolates threats & strips compromised roles instantly.", col: "#38BDF8" },
    { tag: "ROBLOX • /verify", text: "Syncs Roblox accounts, group ranks & ER:LC shifts.", col: "#2EE59D" },
    { tag: "ECONOMY • /expedition", text: "11 interactive mini-games, daily streaks & trading.", col: "#A78BFA" },
    { tag: "PREMIUM • /botprofile", text: "Custom per-server avatar, banner & anti-nuke shield.", col: "#38BDF8" }
  ];

  let w, h, scrollY = 0, t = 0, lastIdx = -1;
  const resize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
  window.addEventListener("resize", resize); resize();
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  const ribbons = [
    { col: "rgba(56, 189, 248, 0.14)", amp: 75, freq: 0.0022, speed: 0.012, yOff: 0.28 },
    { col: "rgba(139, 92, 246, 0.16)", amp: 95, freq: 0.0018, speed: -0.009, yOff: 0.44 },
    { col: "rgba(46, 229, 157, 0.10)", amp: 65, freq: 0.0026, speed: 0.015, yOff: 0.62 }
  ];

  function loop() {
    t += 1;
    ctx.clearRect(0, 0, w, h);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
    const progress = Math.min(0.999, Math.max(0, scrollY / maxScroll));
    const idx = Math.floor(progress * stages.length);

    if (idx !== lastIdx) {
      lastIdx = idx;
      const st = stages[idx];
      pill.innerHTML = `<div style="font-family:monospace;font-size:11px;font-weight:700;color:${st.col};margin-bottom:3px;">${st.tag}</div><div style="font-size:12px;color:#CBD5E1;line-height:1.4;">${st.text}</div>`;
    }

    ribbons.forEach((rb, i) => {
      const baseY = h * rb.yOff + Math.sin(progress * Math.PI + i) * 45;
      const grad = ctx.createLinearGradient(0, baseY - rb.amp, w, baseY + rb.amp);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(0.5, rb.col);
      grad.addColorStop(1, "transparent");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 24) {
        const y = baseY + Math.sin(x * rb.freq + t * rb.speed + progress * 3) * rb.amp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    });

    requestAnimationFrame(loop);
  }
  loop();
})();
