const canvas = document.getElementById('starfield');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let stars = new Array();
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: Math.min(130, Math.floor((canvas.width * canvas.height) / 12000)) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.7 + 0.4,
      vx: (Math.random() - 0.35) * 0.18,
      vy: -(Math.random() * 0.25 + 0.08),
      speed: Math.random() * 0.022 + 0.006,
      phase: Math.random() * Math.PI * 2,
      cyan: Math.random() > 0.72
    }));
  };
  window.addEventListener('resize', resize);
  resize();

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      if (s.y < -5) { s.y = canvas.height + 5; s.x = Math.random() * canvas.width; }
      if (s.x < -5) s.x = canvas.width + 5;
      if (s.x > canvas.width + 5) s.x = -5;

      s.phase += s.speed;
      const alpha = 0.18 + ((Math.sin(s.phase) + 1) / 2) * 0.68;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.cyan ? `rgba(46, 229, 157, ${alpha})` : `rgba(226, 232, 240, ${alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  draw();
}
