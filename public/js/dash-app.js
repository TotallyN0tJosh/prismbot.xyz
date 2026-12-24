(() => {
  const root = document.getElementById("dashRoot");
  const saveBar = document.getElementById("saveBar");
  let user = null, guilds = [], activeGuild = null, activeBot = "prism", activeView = "overview";
  let savedCfg = {}, draftCfg = {}, search = "", filter = "all";

  const demoGuilds = [
    { id: "demo-hq", name: "NorthStar Community HQ", installed: true, demo: true, premium: true },
    { id: "demo-rp", name: "Metro State Roleplay | ER:LC", installed: true, demo: true, premium: false }
  ];

  const defaultCfg = () => ({
    prefix: "!",
    logs: { mod: "#mod-logs", purge: "#message-logs", automod: "#automod-logs", security: "#security-logs", economy: "#economy-logs", showUserId: true },
    modules: {},
    commands: {},
    filters: { antiSpam: "Delete & Warn", inviteLinks: "Delete & Warn", badWords: "Delete", caps: "Disabled", maxViolations: "5" }
  });

  const markDirty = () => {
    const dirty = JSON.stringify(draftCfg) !== JSON.stringify(savedCfg);
    saveBar.classList.toggle("show", dirty);
  };

  document.getElementById("discardBtn").onclick = () => {
    draftCfg = JSON.parse(JSON.stringify(savedCfg));
    markDirty();
    render();
  };

  document.getElementById("applyBtn").onclick = async () => {
    const btn = document.getElementById("applyBtn");
    btn.textContent = "Syncing...";
    try {
      await fetch(`/api/guild/${activeGuild.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draftCfg)
      });
    } catch {}
    localStorage.setItem("prism_cfg_" + activeGuild.id, JSON.stringify(draftCfg));
    savedCfg = JSON.parse(JSON.stringify(draftCfg));
    btn.textContent = "Apply & Sync";
    markDirty();
    render();
  };

  async function init() {
    try {
      const r = await fetch("/api/me");
      const d = await r.json();
      user = d.user || null;
      guilds = (d.guilds && d.guilds.length) ? d.guilds : demoGuilds;
    } catch {
      guilds = demoGuilds;
    }
    render();
  }

  async function selectGuild(g) {
    activeGuild = g;
    activeView = "overview";
    let loaded = null;
    try {
      const r = await fetch(`/api/guild/${g.id}`);
      const d = await r.json();
      if (d && (d.logs || d.modules)) loaded = d;
    } catch {}
    if (!loaded) {
      const local = localStorage.getItem("prism_cfg_" + g.id);
      if (local) loaded = JSON.parse(local);
    }
    savedCfg = Object.assign(defaultCfg(), loaded || {});
    draftCfg = JSON.parse(JSON.stringify(savedCfg));
    markDirty();
    render();
  }
          ${curMod.comingSoon ? `<span style="font-family:monospace;padding:6px 12px;border-radius:999px;background:rgba(56,189,248,0.14);color:#38BDF8;font-size:0.78rem;">COMING SOON</span>` : `<div id="modToggle" class="sw ${mOn?"on":""}"></div>`}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:20px;">
          <div><label style="font-size:0.82rem;font-weight:600;color:#CBD5E1;">Module Audit Log Channel</label><input id="modLogInp" class="d-inp" value="${draftCfg.logs.mod||"#mod-logs"}" /></div>
          <div><label style="font-size:0.82rem;font-weight:600;color:#CBD5E1;">Default Violation Action</label><select id="actSel" class="d-inp">${["Delete & Warn","Mute 10m","Quarantine User","Disabled"].map(o=>`<option ${draftCfg.filters.antiSpam===o?"selected":""}>${o}</option>`).join("")}</select></div>
        </div>
        <h3 style="font-size:1rem;margin:0 0 12px;">Module Commands (${(curMod.commands||[]).length})</h3>
        ${(curMod.commands||[]).length ? curMod.commands.map(c => {
          const cOn = draftCfg.commands[c.name] !== false;
          return `<div class="t-row"><div><div style="font-family:monospace;font-weight:700;color:#38BDF8;">${c.name}</div><div style="font-size:0.84rem;color:#94A3B8;">${c.desc}</div></div><div data-cmd="${c.name}" class="sw ${cOn?"on":""}"></div></div>`;
        }).join("") : `<p style="color:#94A3B8;font-size:0.88rem;">Commands for this upcoming module will appear here upon release.</p>`}`;
    }
    root.innerHTML = `<div class="dash-split">${sidebar}<section class="refract" style="padding:24px;">${mainHtml}</section></div>`;

    document.getElementById("backSrvs").onclick = () => { activeGuild = null; saveBar.classList.remove("show"); render(); };
    root.querySelectorAll("[data-bot]").forEach(b => b.onclick = () => { activeBot = b.dataset.bot; activeView = "overview"; render(); });
    root.querySelectorAll("[data-view]").forEach(b => b.onclick = () => { activeView = b.dataset.view; render(); });
    root.querySelectorAll("[data-log]").forEach(inp => inp.oninput = e => { draftCfg.logs[inp.dataset.log] = e.target.value; markDirty(); });
    const uidT = document.getElementById("uidToggle");
    if (uidT) uidT.onclick = () => { draftCfg.logs.showUserId = !draftCfg.logs.showUserId; markDirty(); render(); };
    const modT = document.getElementById("modToggle");
    if (modT && curMod) modT.onclick = () => { draftCfg.modules[curMod.id] = !(draftCfg.modules[curMod.id] !== false); markDirty(); render(); };
    const mlInp = document.getElementById("modLogInp");
    if (mlInp) mlInp.oninput = e => { draftCfg.logs.mod = e.target.value; markDirty(); };
    const actSel = document.getElementById("actSel");
    if (actSel) actSel.onchange = e => { draftCfg.filters.antiSpam = e.target.value; markDirty(); };
    root.querySelectorAll("[data-cmd]").forEach(sw => sw.onclick = () => { const k = sw.dataset.cmd; draftCfg.commands[k] = !(draftCfg.commands[k] !== false); markDirty(); render(); });
  }

  init();
})();
