document.addEventListener("DOMContentLoaded", () => {
  const bar = document.createElement("div");
  bar.style.cssText = "background:linear-gradient(90deg,rgba(11,14,23,0.98),rgba(17,22,37,0.98));color:#F8FAFC;border-bottom:1px solid rgba(56,189,248,0.35);padding:11px 16px;text-align:center;font-size:13.5px;font-weight:500;position:relative;z-index:9999;letter-spacing:0.01em;";
  bar.innerHTML = `<span style="color:#38BDF8;font-weight:800;margin-right:6px;">🎄 MERRY CHRISTMAS:</span> Our business hours are closed during the holiday while our systems remain in active testing. Read our <a href="/faq.html" style="color:#38BDF8;font-weight:700;text-decoration:underline;">FAQ</a> to understand why. <span style="display:inline-block;margin-left:10px;padding:3px 10px;border-radius:999px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);font-family:monospace;font-size:12px;color:#38BDF8;font-weight:700;">2027 COUNTDOWN: <span id="nyCountdown">--d --h --m --s</span></span>`;
  document.body.prepend(bar);

  const target = new Date("2027-01-01T00:00:00").getTime();
  const tick = () => {
    const el = document.getElementById("nyCountdown");
    if (!el) return;
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.textContent = `${d}d ${String(h).padStart(2,"0")}h ${String(m).padStart(2,"0")}m ${String(s).padStart(2,"0")}s`;
  };
  tick(); setInterval(tick, 1000);

  document.querySelectorAll("a, button").forEach((el) => {
    const label = el.textContent.trim().toLowerCase();
    if (label.includes("add to discord") || label.includes("invite")) {
      el.textContent = "Invites Paused (In Testing)";
      el.removeAttribute("href"); el.removeAttribute("onclick");
      el.style.cssText += ";opacity:0.55!important;cursor:not-allowed!important;pointer-events:none!important;";
    }
    if (label.includes("choose monthly") || label.includes("choose yearly") || label.includes("choose lifetime")) {
      el.textContent = "Coming Soon";
      el.removeAttribute("href"); el.removeAttribute("onclick");
      el.style.cssText += ";opacity:0.55!important;cursor:not-allowed!important;pointer-events:none!important;";
    }
  });
});
