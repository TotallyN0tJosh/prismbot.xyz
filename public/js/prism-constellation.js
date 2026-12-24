(() => {
  const old = document.getElementById("prism-3d-canvas");
  if (old) old.remove();
  const c = document.createElement("canvas");
  c.id = "prism-3d-canvas";
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:block!important;";
  document.body.prepend(c);
  const ctx = c.getContext("2d");
  let w, h, mx = 0, my = 0, scrollY = 0, t = 0;
  const resize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
  window.addEventListener("resize", resize); resize();
  window.addEventListener("mousemove", e => { mx = (e.clientX / w - 0.5) * 2; my = (e.clientY / h - 0.5) * 2; });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  const stages = [
    { title: "Quarantine Shield", sub: "perimeter armed • 0ms", c1: "#38BDF8", c2: "#8B5CF6", px: 0.76, py: 0.36 },
    { title: "Roblox Group Sync", sub: "rank verified & synced", c1: "#2EE59D", c2: "#38BDF8", px: 0.78, py: 0.45 },
    { title: "Prismapalooza Ledger", sub: "economy & streaks active", c1: "#A78BFA", c2: "#2EE59D", px: 0.74, py: 0.50 },
    { title: "Prism Premium", sub: "anti-nuke & custom branding", c1: "#38BDF8", c2: "#C084FC", px: 0.76, py: 0.42 }
  ];

  const dust = Array.from({ length: 42 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: (i % 3 === 0) ? 1.5 : 0.9,
    sp: 0.15 + (i % 5) * 0.06
  }));

  function loop() {
    t += 1;
    ctx.clearRect(0, 0, w, h);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
    const progress = Math.min(0.999, Math.max(0, scrollY / maxScroll));
    const idx = Math.floor(progress * stages.length);
    const st = stages[idx];

    // Subtle ambient star dust
    dust.forEach(d => {
      const dy = ((d.y * h - scrollY * d.sp) % h + h) % h;
      ctx.fillStyle = "rgba(248,250,252,0.22)";
      ctx.beginPath(); ctx.arc(d.x * w, dy, d.r, 0, Math.PI * 2); ctx.fill();
    });

    const cx = w * st.px + mx * 22;
    const cy = h * st.py + my * 16 + Math.sin(t * 0.02) * 8;
    const r = 108;
    const ang = t * 0.004 + progress * Math.PI * 1.5;

    // Refracted light beam connecting prism core to telemetry node
    const nx = cx - 170 + Math.cos(t * 0.015) * 14;
    const ny = cy + 125 + Math.sin(t * 0.015) * 12;

    const beam = ctx.createLinearGradient(cx, cy, nx, ny);
    beam.addColorStop(0, st.c1);
    beam.addColorStop(1, st.c2);
    ctx.strokeStyle = beam;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(nx, ny); ctx.stroke();

    // Soft prism dispersion fan
    const fan = ctx.createLinearGradient(cx, cy, cx + 260, cy - 90);
    fan.addColorStop(0, "rgba(139,92,246,0.13)");
    fan.addColorStop(1, "transparent");
    ctx.fillStyle = fan;
    ctx.beginPath(); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx + 260, cy - 130); ctx.lineTo(cx + 260, cy - 40); ctx.lineTo(cx, cy + 6); ctx.closePath(); ctx.fill();

    // 3D wireframe prism
    const pts = [0, 1, 2].map(i => ({
      x: cx + Math.cos(ang + (i * Math.PI * 2) / 3) * r,
      y: cy + Math.sin(ang + (i * Math.PI * 2) / 3) * r * 0.9
    }));
    const inner = pts.map(p => ({ x: cx + (p.x - cx) * 0.5, y: cy + (p.y - cy) * 0.5 }));

    ctx.strokeStyle = "rgba(56,189,248,0.36)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath(); ctx.stroke();

    ctx.strokeStyle = "rgba(139,92,246,0.28)";
    ctx.beginPath();
    inner.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath(); ctx.stroke();
    pts.forEach((p, i) => { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(inner[i].x, inner[i].y); ctx.stroke(); });

    // Glowing telemetry node + crisp callout label
    const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, 24);
    glow.addColorStop(0, st.c2);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(nx, ny, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(nx, ny, 3.2, 0, Math.PI * 2); ctx.fill();

    ctx.font = "700 12px monospace";
    ctx.fillStyle = st.c1;
    ctx.fillText(st.title, nx + 14, ny - 3);
    ctx.font = "11px monospace";
    ctx.fillStyle = "#94A3B8";
    ctx.fillText(st.sub, nx + 14, ny + 13);

    requestAnimationFrame(loop);
  }
  loop();
})();
