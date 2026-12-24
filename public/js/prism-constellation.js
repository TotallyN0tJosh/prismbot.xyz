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

  const prisms = [
    { x: 0.76, y: 0.36, size: 115, speed: 0.004, phase: 0, main: true },
    { x: 0.86, y: 0.68, size: 54, speed: -0.006, phase: 1.8, main: false },
    { x: 0.62, y: 0.74, size: 42, speed: 0.005, phase: 3.4, main: false },
    { x: 0.90, y: 0.20, size: 36, speed: -0.007, phase: 4.9, main: false }
  ];

  function drawPrism(px, py, r, ang, isMain) {
    const pts = [0, 1, 2].map(i => {
      const a = ang + (i * Math.PI * 2) / 3;
      return { x: px + Math.cos(a) * r, y: py + Math.sin(a) * r * 0.92 };
    });
    const inner = pts.map(p => ({ x: px + (p.x - px) * 0.52, y: py + (p.y - py) * 0.52 }));

    if (isMain) {
      // Soft incoming light beam
      const inGrad = ctx.createLinearGradient(px - r * 2.4, py - r * 0.6, px, py);
      inGrad.addColorStop(0, "transparent");
      inGrad.addColorStop(1, "rgba(248,250,252,0.12)");
      ctx.fillStyle = inGrad;
      ctx.beginPath();
      ctx.moveTo(px - r * 2.4, py - r * 0.65);
      ctx.lineTo(px, py - 6);
      ctx.lineTo(px, py + 6);
      ctx.lineTo(px - r * 2.4, py - r * 0.48);
      ctx.closePath();
      ctx.fill();

      // Dispersed prismatic spectrum fan
      const bands = ["rgba(56,189,248,0.11)", "rgba(139,92,246,0.11)", "rgba(46,229,157,0.08)"];
      bands.forEach((col, idx) => {
        const spread = (idx - 1) * 44;
        const outGrad = ctx.createLinearGradient(px, py, px + r * 3.2, py + spread * 2.2);
        outGrad.addColorStop(0, col);
        outGrad.addColorStop(1, "transparent");
        ctx.fillStyle = outGrad;
        ctx.beginPath();
        ctx.moveTo(px, py - 8);
        ctx.lineTo(px + r * 3.2, py + spread * 2.2 - 34);
        ctx.lineTo(px + r * 3.2, py + spread * 2.2 + 34);
        ctx.lineTo(px, py + 8);
        ctx.closePath();
        ctx.fill();
      });
    }

    // Outer & inner 3D glass facet edges
    ctx.strokeStyle = isMain ? "rgba(56,189,248,0.34)" : "rgba(139,92,246,0.22)";
    ctx.lineWidth = isMain ? 1.4 : 1;
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = "rgba(139,92,246,0.24)";
    ctx.beginPath();
    inner.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();

    pts.forEach((p, i) => {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(inner[i].x, inner[i].y);
      ctx.stroke();
    });
  }

  function loop() {
    t += 1;
    ctx.clearRect(0, 0, w, h);
    const shift = Math.min(scrollY / 800, 1);
    prisms.forEach(p => {
      const px = w * p.x + mx * (p.main ? 22 : 12) - shift * 40;
      const py = h * p.y + my * (p.main ? 16 : 9) + Math.sin(t * 0.015 + p.phase) * 10;
      drawPrism(px, py, p.size, t * p.speed + p.phase, p.main);
    });
    requestAnimationFrame(loop);
  }
  loop();
})();
