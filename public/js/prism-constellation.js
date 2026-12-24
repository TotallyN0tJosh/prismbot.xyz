(() => {
  const old = document.getElementById("prism-3d-canvas"); if (old) old.remove();
  const c = document.createElement("canvas");
  c.id = "prism-3d-canvas";
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:block!important;";
  document.body.prepend(c);
  const ctx = c.getContext("2d");
  let w, h, t = 0;
  const resize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
  window.addEventListener("resize", resize); resize();

  const stars = Array.from({ length: 95 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: (i % 6 === 0) ? 1.8 : (i % 3 === 0 ? 1.2 : 0.8),
    phase: Math.random() * Math.PI * 2,
    speed: 0.015 + Math.random() * 0.025,
    color: i % 5 === 0 ? "56, 189, 248" : (i % 7 === 0 ? "139, 92, 246" : "248, 250, 252")
  }));

  function draw() {
    t += 1;
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const alpha = 0.15 + ((Math.sin(t * s.speed + s.phase) + 1) / 2) * 0.65;
      ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
