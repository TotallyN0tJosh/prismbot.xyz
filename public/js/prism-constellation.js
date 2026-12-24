(() => {
  const old = document.getElementById("prism-3d-canvas"); if (old) old.remove();
  const c = document.createElement("canvas");
  c.id = "prism-3d-canvas";
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:block!important;";
  document.body.prepend(c);
  const ctx = c.getContext("2d");
  let w, h, mx = 0, my = 0, t = 0;
  const resize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
  window.addEventListener("resize", resize); resize();
  window.addEventListener("mousemove", e => { mx = (e.clientX / w - 0.5) * 2; my = (e.clientY / h - 0.5) * 2; });

  const satNodes = [
    { label: "Moderation & Cases", ang: -2.4, dist: 195, col: "#38BDF8" },
    { label: "28-Filter AutoMod", ang: -0.7, dist: 205, col: "#8B5CF6" },
    { label: "Roblox Group Sync", ang: 0.7, dist: 200, col: "#2EE59D" },
    { label: "Economy & Streaks", ang: 2.4, dist: 195, col: "#38BDF8" }
  ];

  function draw() {
    t += 0.004;
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5 + mx * 16;
    const cy = h * 0.46 + my * 12;
    const r = 64;

    // Soft central glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 130);
    g.addColorStop(0, "rgba(56,189,248,0.10)"); g.addColorStop(0.6, "rgba(139,92,246,0.05)"); g.addColorStop(1, "transparent");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 130, 0, Math.PI * 2); ctx.fill();

    // 3D rotating central Prism
    const pts = [0, 1, 2].map(i => ({
      x: cx + Math.cos(t + (i * Math.PI * 2) / 3) * r,
      y: cy + Math.sin(t + (i * Math.PI * 2) / 3) * r * 0.85
    }));
    const inner = pts.map(p => ({ x: cx + (p.x - cx) * 0.45, y: cy + (p.y - cy) * 0.45 }));

    ctx.strokeStyle = "rgba(56,189,248,0.28)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y))); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = "rgba(139,92,246,0.22)";
    ctx.beginPath(); inner.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y))); ctx.closePath(); ctx.stroke();
    pts.forEach((p, i) => { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(inner[i].x, inner[i].y); ctx.stroke(); });

    // Subtle feature links radiating from the Prism
    if (w > 760) {
      satNodes.forEach((s, i) => {
        const a = s.ang + Math.sin(t * 0.8 + i) * 0.08;
        const sx = cx + Math.cos(a) * (s.dist + w * 0.14);
        const sy = cy + Math.sin(a) * s.dist;
        ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(sx, sy); ctx.stroke();
        ctx.fillStyle = s.col; ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.font = "500 11px Inter, sans-serif"; ctx.fillStyle = "rgba(148,163,184,0.48)";
        ctx.fillText(s.label, sx + (Math.cos(a) >= 0 ? 10 : -118), sy + 4);
      });
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
