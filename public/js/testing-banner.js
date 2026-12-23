document.addEventListener("DOMContentLoaded", () => {
  const bar = document.createElement("div");
  bar.style.cssText = "background:#78350f;color:#fef3c7;border-bottom:1px solid #f59e0b;padding:10px 16px;text-align:center;font-size:13.5px;font-weight:600;position:relative;z-index:9999;";
  bar.innerHTML = "⚠️ Warning: Prism &amp; Prismapalooza are currently in active testing. Public bot invites are disabled until everything is 100% complete.";
  document.body.prepend(bar);

  const lockInvites = () => {
    document.querySelectorAll('a[href*="https://discord.com"]').forEach((a) => {
      if (a.href.includes("scope=bot")) {
        a.removeAttribute("href");
        a.style.pointerEvents = "none";
        a.style.opacity = "0.55";
        a.style.cursor = "not-allowed";
        a.textContent = "Invites Disabled (In Testing)";
      }
    });
  };
  lockInvites();
  new MutationObserver(lockInvites).observe(document.body, { childList: true, subtree: true });
});
