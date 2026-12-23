document.addEventListener("DOMContentLoaded", () => {
  const bar = document.createElement("div");
  bar.style.cssText = [
    "background: linear-gradient(90deg, rgba(17,19,26,0.98), rgba(22,25,35,0.98))",
    "color: #F8FAFC",
    "border-bottom: 1px solid rgba(46, 229, 157, 0.35)",
    "padding: 10px 16px",
    "text-align: center",
    "font-size: 13.5px",
    "font-weight: 500",
    "position: relative",
    "z-index: 9999",
    "letter-spacing: 0.01em"
  ].join(";");

  bar.innerHTML = `<span style="color:#2EE59D;font-weight:700;margin-right:6px;">● ACTIVE TESTING:</span> Our systems are currently undergoing active testing. All features remain visible to preview, though new servers cannot be added at this time. Please read our <a href="/faq.html" style="color:#2EE59D;font-weight:700;text-decoration:underline;">FAQ</a> to understand why.`;
  document.body.prepend(bar);

  document.querySelectorAll("a, button").forEach((el) => {
    const label = el.textContent.trim().toLowerCase();
    if (label.includes("add to discord") || label.includes("invite")) {
      el.textContent = "Invites Paused (In Testing)";
      el.removeAttribute("href");
      el.removeAttribute("onclick");
      el.setAttribute("aria-disabled", "true");
      el.style.cssText += ";opacity:0.55 !important;cursor:not-allowed !important;pointer-events:none !important;filter:grayscale(35%);";
    }
  });

  // Mark pricing tiers & checkout buttons as Coming Soon
  document.querySelectorAll("a, button").forEach((el) => {
    const t = el.textContent.trim().toLowerCase();
    if (t.includes("choose monthly") || t.includes("choose yearly") || t.includes("choose lifetime")) {
      el.textContent = "Coming Soon";
      el.removeAttribute("href");
      el.removeAttribute("onclick");
      el.setAttribute("aria-disabled", "true");
      el.style.cssText += ";opacity:0.55 !important;cursor:not-allowed !important;pointer-events:none !important;filter:grayscale(35%);";
    }
  });
});