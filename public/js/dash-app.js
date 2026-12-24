(() => {
  const root = document.getElementById("dashRoot"), bar = document.getElementById("saveBar");
  let user = null, guilds = [], g = null, bot = "prism", view = "overview", saved = {}, draft = {}, q = "", flt = "all";
  const demos = [
    { id: "demo-hq", name: "NorthStar Community HQ", installed: true, owner: true, admin: true, premium: true },
    { id: "demo-rp", name: "Metro State Roleplay | ER:LC", installed: true, owner: false, admin: true, premium: false }
  ];
  const def = () => ({ logs: { mod: "#mod-logs", purge: "#message-logs", automod: "#automod-logs", security: "#security-logs", economy: "#economy-logs", showUserId: true }, modules: {}, commands: {}, act: "Delete & Warn" });
  const syncBar = () => bar && bar.classList.toggle("show", JSON.stringify(draft) !== JSON.stringify(saved));
  document.getElementById("discardBtn").onclick = () => { draft = JSON.parse(JSON.stringify(saved)); syncBar(); draw(); };
  document.getElementById("applyBtn").onclick = async () => {
    try { await fetch("/api/guild/" + g.id, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft) }); } catch {}
    localStorage.setItem("prism_cfg_" + g.id, JSON.stringify(draft));
    saved = JSON.parse(JSON.stringify(draft)); syncBar(); draw();
  };
  async function pick(srv) {
    g = srv; view = "overview"; let d = null;
    try { const r = await fetch("/api/guild/" + srv.id); const j = await r.json(); if (j && j.logs) d = j; } catch {}
    if (!d) try { d = JSON.parse(localStorage.getItem("prism_cfg_" + srv.id)); } catch {}
    saved = Object.assign(def(), d || {}); draft = JSON.parse(JSON.stringify(saved)); syncBar(); draw();
  }
  function draw() {
    if (!g) {
      const list = guilds.filter(s => (!q || s.name.toLowerCase().includes(q.toLowerCase())) && (flt !== "owned" || s.owner) && (flt !== "admin" || s.admin || s.owner) && (flt !== "premium" || s.premium));
      root.innerHTML = `<div class="refract" style="padding:28px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div><h1 style="font-size:2rem;margin:0;">Your Servers</h1><p style="color:#94A3B8;margin:4px 0 0;">Showing ${list.length} servers</p></div>
          ${user ? `<a href="/auth/logout" class="btn-secondary" style="padding:8px 14px;">Log Out (${user.username})</a>` : `<a href="/auth/discord" class="btn-primary" style="padding:9px 18px;">Login with Discord</a>`}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin:20px 0;">
          <input id="sq" class="d-inp" style="max-width:300px;margin:0;" placeholder="Search servers..." value="${q}" />
          <div style="display:flex;gap:8px;flex-wrap:wrap;">${[["all","All"],["owned","Owned"],["admin","Admin"],["premium","★ Premium"]].map(([k,l])=>`<button data-f="${k}" class="btn-secondary" style="padding:7px 14px;cursor:pointer;${flt===k?"border-color:#38BDF8!important;color:#38BDF8!important;":""}">${l}</button>`).join("")}</div>
        </div>
        <div class="srv-grid">${list.map(s=>`<div class="refract" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:44px;height:44px;border-radius:11px;background:linear-gradient(135deg,#38BDF8,#8B5CF6);display:grid;place-items:center;font-weight:800;color:#040508;">${s.name.slice(0,2).toUpperCase()}</div>
            <div><div style="font-weight:700;color:#FFF;">${s.name}</div><div style="font-size:0.76rem;color:#38BDF8;">Open Control Center</div></div>
          </div>
          <button data-id="${s.id}" class="btn-primary" style="width:100%;padding:9px;cursor:pointer;">Open Dashboard &rarr;</button>
        </div>`).join("")}</div></div>`;
      document.getElementById("sq").oninput = e => { q = e.target.value; draw(); };
      root.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { flt = b.dataset.f; draw(); });
      root.querySelectorAll("[data-id]").forEach(b => b.onclick = () => pick(guilds.find(x => x.id === b.dataset.id)));
      return;
    }
    const bData = (window.PRISM_BOTS && window.PRISM_BOTS[bot]) || { name: "Prism", modules: [] };
    const mods = bData.modules || [], cur = mods.find(m => m.id === view);
    const side = `<aside class="refract" style="padding:18px;">
      <button id="bk" class="btn-secondary" style="width:100%;text-align:left;padding:8px 12px;margin-bottom:12px;cursor:pointer;">&larr; All Servers</button>
      <div style="font-weight:800;color:#FFF;">${g.name}</div><div style="font-family:monospace;font-size:0.72rem;color:#64748B;margin-bottom:12px;">ID: ${g.id}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px;">${["prism","prismapalooza"].map(k=>`<button data-b="${k}" class="btn-secondary" style="padding:7px;font-size:0.78rem;cursor:pointer;${bot===k?"border-color:#8B5CF6!important;color:#FFF!important;":""}">${k==="prism"?"Prism":"Prismapalooza"}</button>`).join("")}</div>
      <div data-v="overview" style="padding:8px 12px;border-radius:9px;cursor:pointer;margin-bottom:4px;${view==="overview"?"background:rgba(56,189,248,0.14);color:#38BDF8;font-weight:700;":"color:#94A3B8;"}">Dashboard &amp; Plugins</div>
      <div data-v="audit" style="padding:8px 12px;border-radius:9px;cursor:pointer;margin-bottom:10px;${view==="audit"?"background:rgba(56,189,248,0.14);color:#38BDF8;font-weight:700;":"color:#94A3B8;"}">Audit Log Channels</div>
      ${mods.map(m=>`<div data-v="${m.id}" style="padding:7px 12px;border-radius:9px;font-size:0.84rem;cursor:pointer;display:flex;justify-content:space-between;${view===m.id?"background:rgba(139,92,246,0.18);color:#FFF;":"color:#94A3B8;"}"><span>${m.name}</span>${m.comingSoon?`<span style="font-size:0.65rem;color:#38BDF8;">SOON</span>`:""}</div>`).join("")}
    </aside>`;
    let body = "";
    if (view === "overview") {
      body = `<h2 style="margin:0 0 4px;">${bData.name} Plugins</h2><p style="color:#94A3B8;margin:0 0 16px;">Managing ${g.name}</p>
        <div class="mod-grid">${mods.map(m => {
          const on = draft.modules[m.id] !== false && !m.comingSoon;
          return `<div class="refract" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div><div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;"><strong style="color:#FFF;">${m.name}</strong><span style="font-size:0.68rem;padding:2px 8px;border-radius:999px;background:rgba(56,189,248,0.14);color:#38BDF8;">${m.comingSoon?"SOON":(m.tier==="premium"?"★ PREMIUM":"TESTING")}</span></div><p style="margin:0;color:#94A3B8;font-size:0.84rem;">${m.desc}</p></div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(255,255,255,0.06);"><span style="font-size:0.75rem;color:${on?"#2EE59D":"#94A3B8"};">${m.comingSoon?"Coming Soon":(on?"Enabled":"Disabled")}</span><button data-v="${m.id}" class="btn-secondary" style="padding:5px 11px;font-size:0.8rem;cursor:pointer;">Configure &gt;</button></div>
          </div>`;
        }).join("")}</div>`;
    } else if (view === "audit") {
      body = `<h2 style="margin:0 0 6px;">Audit Log Channels</h2><p style="color:#94A3B8;margin:0 0 18px;">Assign channels for <code>!purge</code>, moderation, AutoMod, and economy logs.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;">${[["mod","Moderation Logs"],["purge","Message & !purge Logs"],["automod","AutoMod Logs"],["security","Quarantine & Raid Logs"],["economy","Economy Logs"]].map(([k,l])=>`<div><label style="font-size:0.82rem;color:#CBD5E1;">${l}</label><input data-lg="${k}" class="d-inp" value="${draft.logs[k]||""}" /></div>`).join("")}</div>
        <div class="t-row" style="margin-top:18px;"><div><strong style="color:#FFF;">Show User ID button on Audit Logs</strong><div style="font-size:0.82rem;color:#94A3B8;">Include quick-copy IDs in log embeds.</div></div><div id="uidT" class="sw ${draft.logs.showUserId?"on":""}"></div></div>`;
    } else if (cur) {
      const on = draft.modules[cur.id] !== false && !cur.comingSoon;
      body = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;"><div><h2 style="margin:0;">${cur.name}</h2><p style="color:#94A3B8;margin:4px 0 0;">${cur.desc}</p></div>${cur.comingSoon?`<span style="color:#38BDF8;font-family:monospace;">COMING SOON</span>`:`<div id="mT" class="sw ${on?"on":""}"></div>`}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px;"><div><label style="font-size:0.82rem;">Module Log Channel</label><input id="ml" class="d-inp" value="${draft.logs.mod||"#mod-logs"}" /></div><div><label style="font-size:0.82rem;">Violation Action</label><select id="ac" class="d-inp">${["Delete & Warn","Mute 10m","Quarantine User","Disabled"].map(o=>`<option ${draft.act===o?"selected":""}>${o}</option>`).join("")}</select></div></div>
        ${(cur.commands||[]).map(c=>`<div class="t-row"><div><strong style="color:#38BDF8;font-family:monospace;">${c.name}</strong><div style="font-size:0.83rem;color:#94A3B8;">${c.desc}</div></div><div data-c="${c.name}" class="sw ${draft.commands[c.name]!==false?"on":""}"></div></div>`).join("")}`;
    }
    root.innerHTML = `<div class="dash-split">${side}<section class="refract" style="padding:24px;">${body}</section></div>`;
    document.getElementById("bk").onclick = () => { g = null; bar.classList.remove("show"); draw(); };
    root.querySelectorAll("[data-b]").forEach(b => b.onclick = () => { bot = b.dataset.b; view = "overview"; draw(); });
    root.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { view = b.dataset.v; draw(); });
    root.querySelectorAll("[data-lg]").forEach(i => i.oninput = e => { draft.logs[i.dataset.lg] = e.target.value; syncBar(); });
    if (document.getElementById("uidT")) document.getElementById("uidT").onclick = () => { draft.logs.showUserId = !draft.logs.showUserId; syncBar(); draw(); };
    if (document.getElementById("mT") && cur) document.getElementById("mT").onclick = () => { draft.modules[cur.id] = !(draft.modules[cur.id] !== false); syncBar(); draw(); };
    if (document.getElementById("ml")) document.getElementById("ml").oninput = e => { draft.logs.mod = e.target.value; syncBar(); };
    if (document.getElementById("ac")) document.getElementById("ac").onchange = e => { draft.act = e.target.value; syncBar(); };
    root.querySelectorAll("[data-c]").forEach(s => s.onclick = () => { draft.commands[s.dataset.c] = !(draft.commands[s.dataset.c] !== false); syncBar(); draw(); });
  }
  (async () => {
    try { const r = await fetch("/api/me"), d = await r.json(); user = d.user || null; guilds = (d.guilds && d.guilds.length) ? d.guilds : demos; } catch { guilds = demos; }
    draw();
  })();
})();
