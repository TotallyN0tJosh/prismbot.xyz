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
    [
      { cmd: "/quarantine • Security", desc: "Isolates threats & strips roles instantly", col: "#38BDF8", dx: -195, dy: 110 },
      { cmd: "!automod • Filter", desc: "Blocks raid spam & phishing links 24/7", col: "#8B5CF6", dx: -150, dy: -125 }
    ],
    [
      { cmd: "/verify • Roblox Sync", desc: "Links Roblox accounts & syncs group ranks", col: "#2EE59D", dx: -205, dy: 95 },
      { cmd: "/session • ER:LC Tools", desc: "Manages private server shifts & logs", col: "#38BDF8", dx: -145, dy: -120 }
    ],
    [
      { cmd: "/expedition • Economy", desc: "11 interactive mini-games & daily streaks", col: "#A78BFA", dx: -200, dy: 115 },
      { cmd: "/auction • Trading", desc: "Safe player-to-player market & crews", col: "#2EE59D", dx: -155, dy: -115 }
    ],
    [
      { cmd: "/botprofile • Premium", desc: "Custom per-server avatar, bio & banner", col: "#38BDF8", dx: -210, dy: 105 },
      { cmd: "/autopunish • Rules", desc: "Automated warning escalation & anti-nuke", col: "#C084FC", dx: -150, dy: -120 }
    ]
  ];

  const dust = Array.from({ length: 40 }, (_, i) => ({
    x: ((i * 73) % 100) / 100, y: ((i * 41) % 100) / 100,
    r: i % 3 === 0 ? 1.5 : 0.9, sp: 0.14 + (i % 5) * 0.05
  }));

  function loop() {
    t += 1;
    ctx.clearRect(0, 0, w, h);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
    const progress = Math.min(0.999, Math.max(0, scrollY / maxScroll));
    const idx = Math.floor(progress * stages.length);
    const beams = stages[idx];

    dust.forEach(d => {
      const dy = ((d.y * h - scrollY * d.sp) % h + h) % h;
      ctx.fillStyle = "rgba(248,250,252,0.2)";
      ctx.beginPath(); ctx.arc(d.x * w, dy, d.r, 0, Math.PI * 2); ctx.fill();
    });

    const cx = w * 0.78 + mx * 20;
    const cy = h * 0.44 + my * 15 + Math.sin(t * 0.02) * 8;
    const r = 104;
    const ang = t * 0.004 + progress * Math.PI * 1.6;

    // 3D wireframe prism
    const pts = [0, 1, 2].map(i => ({
      x: cx + Math.cos(ang + (i * Math.PI * 2) / 3) * r,
      y: cy + Math.sin(ang + (i * Math.PI * 2) / 3) * r * 0.9
    }));
    const inner = pts.map(p => ({ x: cx + (p.x - cx) * 0.5, y: cy + (p.y - cy) * 0.5 }));

    ctx.strokeStyle = "rgba(56,189,248,0.36)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y))); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = "rgba(139,92,246,0.28)";
    ctx.beginPath(); inner.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y))); ctx.closePath(); ctx.stroke();
    pts.forEach((p, i) => { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(inner[i].x, inner[i].y); ctx.stroke(); });

    // Multi-beam module & command callouts
    beams.forEach((b, bi) => {
      const nx = cx + b.dx + Math.cos(t * 0.015 + bi) * 10;
      const ny = cy + b.dy + Math.sin(t * 0.015 + bi) * 10;
      const g = ctx.createLinearGradient(cx, cy, nx, ny);
      g.addColorStop(0, "rgba(139,92,246,0.25)"); g.addColorStop(1, b.col);
      ctx.strokeStyle = g; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(nx, ny); ctx.stroke();

      const halo = ctx.createRadialGradient(nx, ny, 0, nx, ny, 20);
      halo.addColorStop(0, b.col); halo.addColorStop(1, "transparent");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(nx, ny, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFF"; ctx.beginPath(); ctx.arc(nx, ny, 2.8, 0, Math.PI * 2); ctx.fill();

      ctx.font = "700 11.5px monospace"; ctx.fillStyle = b.col;
      ctx.fillText(b.cmd, nx - 175, ny - 4);
      ctx.font = "10.5px sans-serif"; ctx.fillStyle = "#94A3B8";
      ctx.fillText(b.desc, nx - 175, ny + 11);
    });

    requestAnimationFrame(loop);
  }
  loop();
})();
