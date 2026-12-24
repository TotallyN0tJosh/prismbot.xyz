(() => {
  const root = document.getElementById("dashRoot"), bar = document.getElementById("saveBar");
  let user = null, guilds = [], g = null, bot = "prism", view = "overview", saved = {}, draft = {}, q = "", flt = "all", chList = [], chSearch = "", formQ = "";
  const demos = [
    { id: "demo-hq", name: "NorthStar Community HQ", installed: true, owner: true, admin: true, premium: true },
    { id: "demo-rp", name: "Metro State Roleplay | ER:LC", installed: true, owner: false, admin: true, premium: false }
  ];
  const filterDefs = [
    ["antiSpam", "Anti-Spam"], ["multiSpam", "Multi-User Spam"],
    ["scamPatterns", "Common Scam/Abuse Patterns"], ["badWords", "Bad Words"],
    ["imageSpam", "Image Spam"], ["stickers", "Stickers"],
    ["inviteLinks", "Invite Links"], ["caps", "Excessive Caps"]
  ];
  const def = () => ({
    logs: { mod: "#mod-logs", purge: "#message-logs", automod: "#automod-logs", security: "#security-logs", economy: "#economy-logs", showUserId: true },
    modules: {}, commands: {},
    automod: { maxViolations: "5", muteMins: "30", ignoreRole: "@Moderator", filters: { antiSpam: "Disabled", multiSpam: "Disabled", scamPatterns: "Delete & Warn Author", badWords: "Delete", imageSpam: "Disabled", stickers: "Disabled", inviteLinks: "Delete & Warn Author", caps: "Disabled" } },
    forms: []
  });
  const syncBar = () => bar && bar.classList.toggle("show", JSON.stringify(draft) !== JSON.stringify(saved));
  document.getElementById("discardBtn").onclick = () => { draft = JSON.parse(JSON.stringify(saved)); syncBar(); draw(); };
  document.getElementById("applyBtn").onclick = async () => {
    try { await fetch("/api/guild/" + g.id, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft) }); } catch {}
    localStorage.setItem("prism_cfg_" + g.id, JSON.stringify(draft));
    saved = JSON.parse(JSON.stringify(draft)); syncBar(); draw();
  };
  async function pick(srv) {
    g = srv; view = "overview"; chSearch = ""; let d = null;
    try { const r = await fetch("/api/guild/" + srv.id); const j = await r.json(); if (j && j.logs) d = j; } catch {}
    if (!d) try { d = JSON.parse(localStorage.getItem("prism_cfg_" + srv.id)); } catch {}
    try { const cr = await fetch("/api/guild/" + srv.id + "/channels"); chList = await cr.json(); } catch { chList = [{ name: "#mod-logs" }, { name: "#automod-logs" }]; }
    saved = Object.assign(def(), d || {});
    saved.automod = Object.assign(def().automod, saved.automod || {});
    saved.automod.filters = Object.assign(def().automod.filters, saved.automod.filters || {});
    draft = JSON.parse(JSON.stringify(saved)); syncBar(); draw();
  }
      <div class="refract" style="padding:18px;margin-bottom:18px;">
        <div style="font-weight:700;color:#FFF;margin-bottom:12px;">Core Settings</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;">
          <div><label style="font-size:0.82rem;color:#CBD5E1;">${cur.name} Log Channel</label><input id="chFilter" class="d-inp" style="margin-bottom:6px;padding:7px 10px;font-size:0.82rem;" placeholder="Search channels..." value="${chSearch}" /><select id="ml" class="d-inp" style="margin:0;">${filteredCh.map(c=>`<option value="${c.name}" ${(isAuto?draft.logs.automod:draft.logs.mod)===c.name?"selected":""}>${c.name}</option>`).join("")}</select></div>
          <div><label style="font-size:0.82rem;color:#CBD5E1;">Max Violations Threshold</label><input id="maxV" type="number" class="d-inp" value="${draft.automod.maxViolations}" /></div>
          <div><label style="font-size:0.82rem;color:#CBD5E1;">Mute Length (minutes)</label><input id="muteM" type="number" class="d-inp" value="${draft.automod.muteMins}" /></div>
        </div>
      </div>
      ${isAuto ? `<h3 style="font-size:1.1rem;margin:0 0 12px;">Filters</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-bottom:22px;">${filterDefs.map(([fk,fl])=>{const val=draft.automod.filters[fk]||"Disabled",act=val!=="Disabled";return `<div class="refract" style="padding:16px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><strong style="color:#FFF;font-size:0.95rem;">${fl}</strong><span style="font-size:0.75rem;color:#94A3B8;background:rgba(255,255,255,0.05);padding:3px 9px;border-radius:7px;">&#9881; Settings</span></div><select data-flt="${fk}" class="d-inp" style="margin:0;font-weight:${act?"800":"500"};color:${act?"#38BDF8":"#94A3B8"};border-color:${act?"rgba(56,189,248,0.45)":"rgba(255,255,255,0.1)"};">${["Disabled","Delete","Warn Author","Delete & Warn Author"].map(o=>`<option value="${o}" ${val===o?"selected":""}>${o}</option>`).join("")}</select></div>`;}).join("")}</div>` : ""}
      <h3 style="font-size:1rem;margin:0 0 12px;">Module Commands (${(cur.commands||[]).length})</h3>
      ${(cur.commands||[]).map(c=>{const cOn=draft.commands[c.name]!==false;return `<div class="t-row"><div><strong style="color:#38BDF8;font-family:monospace;">${c.name}</strong><div style="font-size:0.83rem;color:#94A3B8;">${c.desc}</div></div><div data-c="${c.name}" class="sw ${cOn?"on":""}"></div></div>`;}).join("")}`;
    }
    root.innerHTML = `<div class="dash-split">${sidebar}<section class="refract" style="padding:24px;">${body}</section></div>`;
    document.getElementById("bk").onclick = () => { g = null; bar.classList.remove("show"); draw(); };
    root.querySelectorAll("[data-b]").forEach(b => b.onclick = () => { bot = b.dataset.b; view = "overview"; draw(); });
    root.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { view = b.dataset.v; chSearch = ""; draw(); });
    root.querySelectorAll("[data-lg]").forEach(i => i.oninput = e => { draft.logs[i.dataset.lg] = e.target.value; syncBar(); });
    if (document.getElementById("uidT")) document.getElementById("uidT").onclick = () => { draft.logs.showUserId = !draft.logs.showUserId; syncBar(); draw(); };
    if (document.getElementById("mT") && cur) document.getElementById("mT").onclick = () => { draft.modules[cur.id] = !(draft.modules[cur.id] !== false); syncBar(); draw(); };
    if (document.getElementById("chFilter")) document.getElementById("chFilter").oninput = e => { chSearch = e.target.value; draw(); };
    if (document.getElementById("ml") && cur) document.getElementById("ml").onchange = e => { if (cur.id === "automod") draft.logs.automod = e.target.value; else draft.logs.mod = e.target.value; syncBar(); draw(); };
    if (document.getElementById("maxV")) document.getElementById("maxV").oninput = e => { draft.automod.maxViolations = e.target.value; syncBar(); };
    if (document.getElementById("muteM")) document.getElementById("muteM").oninput = e => { draft.automod.muteMins = e.target.value; syncBar(); };
    root.querySelectorAll("[data-flt]").forEach(sel => sel.onchange = e => { draft.automod.filters[sel.dataset.flt] = e.target.value; syncBar(); draw(); });
    root.querySelectorAll("[data-c]").forEach(s => s.onclick = () => { draft.commands[s.dataset.c] = !(draft.commands[s.dataset.c] !== false); syncBar(); draw(); });
    if (document.getElementById("fSearch")) document.getElementById("fSearch").oninput = e => { formQ = e.target.value; draw(); };
    const addForm = () => { const title = prompt("Form Title (e.g., Staff Application):"); if (!title) return; const ch = prompt("Log Responses Channel:", "#applications") || "#applications"; draft.forms.push({ title, channel: ch, questions: 4 }); syncBar(); draw(); };
    if (document.getElementById("newFormBtn")) document.getElementById("newFormBtn").onclick = addForm;
    if (document.getElementById("newFormEmpty")) document.getElementById("newFormEmpty").onclick = addForm;
    root.querySelectorAll("[data-delform]").forEach(b => b.onclick = () => { draft.forms.splice(Number(b.dataset.delform), 1); syncBar(); draw(); });
  }
  (async () => {
    try { const r = await fetch("/api/me"), d = await r.json(); user = d.user || null; guilds = (d.guilds && d.guilds.length) ? d.guilds : demos; } catch { guilds = demos; }
    draw();
  })();
})();
