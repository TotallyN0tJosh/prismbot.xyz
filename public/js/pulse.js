let cur = 0;
function anim(el, a, b, ms) {
  if (!el) return;
  const t0 = performance.now();
  function f(n) {
    const p = Math.min((n - t0) / ms, 1);
    el.textContent = Math.floor(a + (b - a) * (1 - Math.pow(1 - p, 3))).toLocaleString();
    if (p < 1) requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
}
function spark(arr, spiked) {
  if (!arr || arr.length < 2) return;
  const mn = Math.min(...arr) * 0.94;
  const mx = (Math.max(...arr) * 1.03) || 1;
  const pts = arr.map((v, i) => [
    10 + (i / (arr.length - 1)) * 300,
    80 - ((v - mn) / (mx - mn || 1)) * 65
  ]);
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  const path = document.getElementById("sparkPath");
  const area = document.getElementById("sparkArea");
  const dot = document.getElementById("sparkDot");
  if (path) path.setAttribute("d", d);
  if (area) area.setAttribute("d", d + " L310,88 L10,88 Z");
  const last = pts[pts.length - 1];
  if (dot && last) {
    dot.setAttribute("cx", last[0].toFixed(1));
    dot.setAttribute("cy", last[1].toFixed(1));
    dot.setAttribute("r", spiked ? "7.5" : "5");
    setTimeout(() => dot.setAttribute("r", "5"), 700);
  }
}
async function sync(first) {
  try {
    const d = await (await fetch("/api/stats")).json();
    const el = document.getElementById("pulseHeroNum");
    const target = d.totalUsers || d.activeUsers || 0;
    if (first) anim(el, 0, target, 1200);
    else if (target !== cur) anim(el, cur, target, 550);
    cur = target;
    const srvEl = document.getElementById("statServers");
    const usrEl = document.getElementById("statUsers");
    const premEl = document.getElementById("statPremium");
    if (srvEl) srvEl.textContent = (d.totalServers || 1).toLocaleString();
    if (usrEl) usrEl.textContent = (d.activeUsers || d.totalUsers || 0).toLocaleString();
    if (premEl) premEl.textContent = (d.totalPremium || 0).toLocaleString();
    const hist = d.history || [];
    const spiked = !first && hist.length > 0 && hist[hist.length - 1] > (hist[hist.length - 2] || 0);
    spark(hist, spiked);
  } catch {}
}
sync(true);
setInterval(() => sync(false), 3000);
