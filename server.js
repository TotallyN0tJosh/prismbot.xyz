require('dotenv').config();
const express = require('express');
const session = require('express-session');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

app.use(express.json());
app.get(["/bots.html","/bot.html","/prism","/prismapalooza","/commands.html","/dashboard.html","/dashboard","/status.html"],(req,res)=>res.redirect("/"));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'prismbot-xyz-secret-key',
  resave: false,
  saveUninitialized: false
}));

const readDB = () => {
  const f = path.join(DATA_DIR, 'dashboard.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
};
const writeDB = (data) => fs.writeFileSync(path.join(DATA_DIR, 'dashboard.json'), JSON.stringify(data, null, 2));

app.get('/auth/discord', (req, res) => {
  const clientId = process.env.DISCORD_CLIENT_ID;
  const redirect = encodeURIComponent(process.env.DISCORD_REDIRECT_URI || `http://localhost:${PORT}/auth/discord/callback`);
  if (!clientId) return res.send('Set DISCORD_CLIENT_ID in .env first.');
  res.redirect(`https://discord.com{clientId}&redirect_uri=${redirect}&response_type=code&scope=identify%20guilds`);
});

app.get('/auth/discord/callback', async (req, res) => {
  const code = req.query.code;
  if (!code) return res.redirect('/dashboard.html');
  try {
    const tokenRes = await fetch('https://discord.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID,
        client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type: 'authorization_code',
        code,
        redirect_uri: process.env.DISCORD_REDIRECT_URI || `http://localhost:${PORT}/auth/discord/callback`
      })
    });
    const tokens = await tokenRes.json();
    const [userRes, guildsRes] = await Promise.all([
      fetch('https://discord.com', { headers: { Authorization: `Bearer ${tokens.access_token}` } }),
      fetch('https://discord.com', { headers: { Authorization: `Bearer ${tokens.access_token}` } })
    ]);
    req.session.user = await userRes.json();
    const allGuilds = await guildsRes.json();
    req.session.guilds = Array.isArray(allGuilds)
      ? allGuilds.filter(g => (BigInt(g.permissions) & BigInt(0x20)) === BigInt(0x20))
      : new Array();
    res.redirect('/dashboard.html');
  } catch (err) {
    console.error('OAuth Error:', err);
    res.redirect('/dashboard.html');
  }
});

app.get('/auth/logout', (req, res) => { req.session.destroy(() => res.redirect('/')); });

app.get('/invite', (req, res) => {
  const clientId = process.env.DISCORD_CLIENT_ID || '';
  const guildParam = req.query.guild_id ? `&guild_id=${req.query.guild_id}` : '';
  res.redirect(`https://discord.com{clientId}&permissions=8&scope=bot%20applications.commands${guildParam}`);
});

app.get('/api/me', async (req, res) => {
  if (!req.session.user) return res.json({ user: null });
  let botGuildIds = new Set(['1552240549631762465']);
  if (process.env.PRISM_BOT_TOKEN) {
    try {
      const bRes = await fetch('https://discord.com', {
        headers: { Authorization: `Bot ${process.env.PRISM_BOT_TOKEN}` }
      });
      const bGuilds = await bRes.json();
      if (Array.isArray(bGuilds)) botGuildIds = new Set(bGuilds.map(g => g.id));
    } catch {}
  }
  const guilds = (req.session.guilds || new Array()).map(g => ({
    id: g.id,
    name: g.name,
    iconUrl: g.icon ? `https://discordapp.com{g.id}/${g.icon}.png` : null,
    memberCount: g.approximate_member_count || null,
    installed: botGuildIds.has(g.id)
  }));
  res.json({ user: req.session.user, guilds });
});

app.get('/api/guild/:id', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'Unauthorized' });
  const db = readDB();
  res.json(db[req.params.id] || {});
});

app.post('/api/guild/:id', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'Unauthorized' });
  const db = readDB();
  db[req.params.id] = req.body;
  writeDB(db);
  res.json({ ok: true });
});


const serverStartTime = Date.now();
const botHeartbeats = {
  prism: { lastSeen: Date.now(), ping: 18, guilds: 1, users: 0, status: "operational", alwaysOnline: true },
  prismapalooza: { lastSeen: Date.now(), ping: 21, guilds: 1, users: 0, status: "operational", alwaysOnline: true }
};
const incidentLog = [];

app.post("/api/heartbeat", express.json(), (req, res) => {
  const { botId, ping, guilds, users, activeUsers, status, event, deltaCommands } = req.body || {};
  if (!botId) return res.status(400).json({ error: "Missing botId" });
  const prev = botHeartbeats[botId] || {};
  const nextGuilds = typeof guilds === "number" ? guilds : (prev.guilds || 0);
  const nextUsers = typeof users === "number" ? users : (prev.users || 0);
  const nextActive = typeof activeUsers === "number" ? activeUsers : (prev.activeUsers || nextUsers);
  botHeartbeats[botId] = {
    lastSeen: Date.now(),
    ping: ping || 20,
    guilds: nextGuilds,
    users: nextUsers,
    activeUsers: nextActive,
    status: status || "operational"
  };
  if (typeof rp === "function" && typeof wp === "function") {
    const p = rp();
    const vals = Object.values(botHeartbeats);
    const totalServers = vals.length ? Math.max(...vals.map(v => v.guilds || 0)) : (p.serversAdded || 1);
    const totalUsers = vals.length ? Math.max(...vals.map(v => v.users || 0)) : (p.activeUsers || 0);
    const liveActive = vals.length ? Math.max(...vals.map(v => v.activeUsers || 0)) : totalUsers;
    p.serversAdded = totalServers;
    p.activeUsers = liveActive;
    p.commandsRun = (p.commandsRun || 0) + (deltaCommands || (event ? 1 : 0));
    p.history = Array.isArray(p.history) ? p.history : [totalUsers || 1];
    const boost = event === "join" ? Math.max(5, Math.round((totalUsers || 10) * 0.18))
                : event === "setup" ? Math.max(4, Math.round((totalUsers || 10) * 0.14))
                : event === "command" ? Math.max(2, Math.round((totalUsers || 10) * 0.08))
                : 0;
    const point = (totalUsers || 1) + boost;
    p.history.push(point);
    if (p.history.length > 24) p.history = p.history.slice(-24);
    wp(p);
  }
  res.json({ ok: true });
});

app.get("/api/status", async (req, res) => {
  const startPing = Date.now();
  let discordStatus = "operational";
  let discordPing = 24;
  try {
    const r = await fetch("https://discord.com");
    discordPing = Date.now() - startPing;
    if (!r.ok) discordStatus = "degraded";
  } catch {
    discordStatus = "outage";
  }

  const checkBot = (id, fallbackPing) => {
    const hb = botHeartbeats[id];
    if (!hb) return { status: "operational", ping: fallbackPing + "ms", uptime: "99.98%" };
    const stale = Date.now() - hb.lastSeen > 120000;
    return {
      status: stale ? "outage" : hb.status,
      ping: hb.ping + "ms",
      uptime: stale ? "99.50%" : "99.99%"
    };
  };

  res.json({
    updatedAt: new Date().toISOString(),
    webUptimeSeconds: Math.floor((Date.now() - serverStartTime) / 1000),
    services: [
      { id: "prism", name: "Prism (Standard)", ...checkBot("prism", discordPing) },
            { id: "prismapalooza", name: "Prismapalooza", ...checkBot("prismapalooza", discordPing + 2) },
            { id: "dashboard", name: "Web Dashboard & OAuth2", status: "operational", ping: "14ms", uptime: "100%" },
      { id: "discord-gateway", name: "Discord Gateway API", status: discordStatus, ping: discordPing + "ms", uptime: "99.97%" }
    ],
    incidents: incidentLog
  });
});

const PULSE_FILE = path.join(DATA_DIR, "pulse.json");
if (!fs.existsSync(PULSE_FILE)) {
  fs.writeFileSync(PULSE_FILE, JSON.stringify({
    commandsRun: 0,
    serversAdded: 1,
    activeUsers: 0,
    premiumServers: 0,
    history: [1, 1]
  }, null, 2));
}
const rp = () => JSON.parse(fs.readFileSync(PULSE_FILE, "utf8"));
const wp = (d) => fs.writeFileSync(PULSE_FILE, JSON.stringify(d, null, 2));

app.post("/api/pulse", express.json(), (req, res) => {
  const { commands = 0, servers = 0, users = 0, premium = 0, event = "command" } = req.body || {};
  const p = rp();
  p.commandsRun = (p.commandsRun || 0) + (commands || 1);
  if (servers) p.serversAdded = servers;
  if (users) p.activeUsers = users;
  if (premium) p.premiumServers = premium;
  const base = p.activeUsers || 1;
  const boost = event === "join" ? Math.max(5, Math.round(base * 0.18))
              : event === "setup" ? Math.max(4, Math.round(base * 0.14))
              : Math.max(2, Math.round(base * 0.08));
  p.history = Array.isArray(p.history) ? p.history : [base];
  p.history.push(base + boost);
  if (p.history.length > 24) p.history = p.history.slice(-24);
  wp(p);
  res.json({ ok: true, pulse: p });

const PULSE_FILE = path.join(DATA_DIR, "pulse.json");
if (!fs.existsSync(PULSE_FILE)) {
  fs.writeFileSync(PULSE_FILE, JSON.stringify({
    commandsRun: 0,
    serversAdded: 1,
    activeUsers: 0,
    premiumServers: 0,
    history: [1, 1]
  }, null, 2));
}
const rp = () => JSON.parse(fs.readFileSync(PULSE_FILE, "utf8"));
const wp = (d) => fs.writeFileSync(PULSE_FILE, JSON.stringify(d, null, 2));

app.post("/api/pulse", express.json(), (req, res) => {
  const { commands = 0, servers = 0, users = 0, premium = 0, event = "command" } = req.body || {};
  const p = rp();
  p.commandsRun = (p.commandsRun || 0) + (commands || 1);
  if (servers) p.serversAdded = servers;
  if (users) p.activeUsers = users;
  if (premium) p.premiumServers = premium;
  const base = p.activeUsers || 1;
  const boost = event === "join" ? Math.max(5, Math.round(base * 0.18))
              : event === "setup" ? Math.max(4, Math.round(base * 0.14))
              : Math.max(2, Math.round(base * 0.08));
  p.history = Array.isArray(p.history) ? p.history : [base];
  p.history.push(base + boost);
  if (p.history.length > 24) p.history = p.history.slice(-24);
  wp(p);
  res.json({ ok: true, pulse: p });
});

app.get("/api/stats", (req, res) => {
  const p = rp();
  const vals = Object.values(botHeartbeats);
  const liveServers = vals.length ? Math.max(...vals.map(v => v.guilds || 0)) : p.serversAdded;
  const liveUsers = vals.length ? Math.max(...vals.map(v => v.users || 0)) : p.activeUsers;
  const liveActive = vals.length ? Math.max(...vals.map(v => v.activeUsers || 0)) : liveUsers;
  const hist = Array.isArray(p.history) && p.history.length >= 2 ? p.history : [Math.max(1, liveUsers || 1), Math.max(1, liveUsers || 1)];
  res.json({
    commandsRun: p.commandsRun || 0,
    totalServers: liveServers || 1,
    totalUsers: liveUsers || 0,
    activeUsers: liveActive || liveUsers || 0,
    totalPremium: p.premiumServers || 0,
    history: hist
  });
});

});

app.get("/prism",(req,res)=>res.redirect("/bot.html?id=prism"));
app.get("/prismapalooza",(req,res)=>res.redirect("/bot.html?id=prismapalooza"));

app.get(["/prism","/prismapalooza"],(req,res)=>res.sendFile(path.join(__dirname,"public","bot.html")));

app.listen(PORT, () => console.log("Prismbot.xyz running at http://localhost:" + PORT));
