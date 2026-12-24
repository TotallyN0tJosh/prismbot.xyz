(() => {
  if (document.getElementById("prism-3d-canvas")) return;
  const c = document.createElement("canvas");
  c.id = "prism-3d-canvas";
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:block!important;";
  document.body.prepend(c);
  const ctx = c.getContext("2d");
  let w, h, mx = 0, my = 0, scrollY = 0;
  const resize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
  window.addEventListener("resize", resize); resize();
  window.addEventListener("mousemove", e => { mx = (e.clientX / w - 0.5) * 2; my = (e.clientY / h - 0.5) * 2; });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  const nodes = Array.from({ length: 78 }, (_, i) => {
    const phi = Math.acos(1 - 2 * (i + 0.5) / 78);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 130 + (i % 5) * 34;
    return { x: r * Math.sin(phi) * Math.cos(theta), y: r * Math.sin(phi) * Math.sin(theta), z: r * Math.cos(phi), s: i % 7 === 0 ? 2.4 : 1.3 };
  });

  const events = [
    { title: "Roblox Sync", sub: "group rank verified", color: "#38BDF8" },
    { title: "Quarantine Shield", sub: "perimeter armed • 0ms", color: "#8B5CF6" },
    { title: "AutoMod Mesh", sub: "raid filter active", color: "#38BDF8" },
    { title: "Prismapalooza", sub: "economy ledger synced", color: "#A78BFA" }
  ];
  let activePing = { idx: 0, ev: 0, alpha: 0, dir: 1 };
  setInterval(() => { activePing = { idx: Math.floor(Math.random() * 24), ev: (activePing.ev + 1) % events.length, alpha: 0.02, dir: 1 }; }, 4200);
  let t = 0;
  function draw() {
    t += 0.0035;
    ctx.clearRect(0, 0, w, h);
    const shift = Math.min(scrollY / 650, 1);
    const cx = w * (0.72 - shift * 0.22) + mx * 18;
    const cy = h * (0.44 + shift * 0.06) + my * 14;
    const rotY = t + mx * 0.25;
    const rotX = t * 0.4 + my * 0.18;

    // Concentric radar rings & spokes
    ctx.strokeStyle = "rgba(139,92,246,0.11)";
    ctx.lineWidth = 1;
    [95, 165, 245].forEach(rad => { ctx.beginPath(); ctx.arc(cx, cy, rad + shift * 35, 0, Math.PI * 2); ctx.stroke(); });

    const spokes = ["roblox-sync", "shard-mesh", "quarantine", "economy"];
    spokes.forEach((lbl, i) => {
      const ang = (i * Math.PI / 2) + t * 0.5;
      const ex = cx + Math.cos(ang) * 290, ey = cy + Math.sin(ang) * 290;
      ctx.strokeStyle = "rgba(56,189,248,0.09)";
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = "rgba(148,163,184,0.32)";
      ctx.font = "10px monospace";
      ctx.fillText(lbl, cx + Math.cos(ang) * 145 + 6, cy + Math.sin(ang) * 145 - 4);
    });

    // Core NorthStar hub
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 36);
    grad.addColorStop(0, "rgba(56,189,248,0.55)");
    grad.addColorStop(0.5, "rgba(139,92,246,0.18)");
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, 36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();

    // Project 3D nodes
    const proj = nodes.map(n => {
      const x1 = n.x * Math.cos(rotY) - n.z * Math.sin(rotY);
      const z1 = n.z * Math.cos(rotY) + n.x * Math.sin(rotY);
      const y2 = n.y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = z1 * Math.cos(rotX) + n.y * Math.sin(rotX);
      const scale = 520 / (520 + z2);
      return { x: cx + x1 * scale, y: cy + y2 * scale, z: z2, s: n.s * scale };
    });

    // Connect nearby nodes
    for (let i = 0; i < proj.length; i++) {
      for (let j = i + 1; j < proj.length; j++) {
        const dx = proj[i].x - proj[j].x, dy = proj[i].y - proj[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 88) {
          ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 88) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(proj[i].x, proj[i].y); ctx.lineTo(proj[j].x, proj[j].y); ctx.stroke();
        }
      }
    }

    proj.forEach((p, idx) => {
      ctx.fillStyle = idx % 4 === 0 ? "rgba(56,189,248,0.75)" : "rgba(248,250,252,0.45)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill();
    });

    // Live telemetry ping
    if (activePing.alpha > 0) {
      activePing.alpha += activePing.dir * 0.015;
      if (activePing.alpha >= 1) activePing.dir = -0.6;
      if (activePing.alpha <= 0) activePing.alpha = 0;
      const p = proj[activePing.idx];
      const ev = events[activePing.ev];
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, activePing.alpha));
      ctx.strokeStyle = ev.color; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
      ctx.fillStyle = ev.color; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = "600 11px monospace"; ctx.fillStyle = ev.color;
      ctx.fillText(ev.title, p.x + 10, p.y - 4);
      ctx.font = "10px monospace"; ctx.fillStyle = "#94A3B8";
      ctx.fillText(ev.sub, p.x + 10, p.y + 10);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
