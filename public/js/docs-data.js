const PRISM_DOCS = {
  categories: [
    {
      id: "quickstart",
      name: "Quick Start",
      items: [
        { title: "Inviting & Initial Setup", tag: "All Bots", body: "Invite Prism or Prismapalooza with Administrator (or Manage Roles, Manage Channels, Kick/Ban Members, and Moderate Members). Run /setup in any channel to configure your mod log channel, staff roles, and custom prefix." },
        { title: "Custom Prefix & Slash Commands", tag: "Prism & Premium", body: "Every moderation and utility command works with both slash commands (/) and your custom prefix (default !). Use /prefix <symbol> to change your server prefix anytime." },
        { title: "Role Hierarchy Order", tag: "Permissions", body: "Place the Prism or Prismapalooza role above any member or muted roles in Server Settings > Roles so the bot can manage roles and moderate users properly." }
      ]
    },
    {
      id: "modules",
      name: "Bot Modules",
      items: [
        { title: "Moderation & Case Logging", tag: "Prism", body: "Every /warn, /mute, /kick, /softban, and /ban generates a tracked Case ID with moderator details, duration, and reason. Manage history with /case and /clearcases." },
        { title: "AutoMod & Anti-Spam Filters", tag: "Prism & Premium", body: "Filter invite links, mass mentions, slurs, caps spam, and suspicious links with /automod. Configure ignored channels and staff bypass roles in the setup menu." },
        { title: "Roblox Verification & Group Sync", tag: "Prism Premium", body: "Link Discord members to their Roblox accounts and sync Roblox group ranks to Discord roles using /robloxsetup and /verify." },
        { title: "Prismapalooza Economy & Mini-Games", tag: "Prismapalooza", body: "Engage your server with daily rewards, leaderboards, trivia, duels, and server shop items powered by Prismapalooza." }
      ]
    },
    {
      id: "variables",
      name: "Placeholders & Variables",
      items: [
        { title: "User & Server Variables", tag: "Embeds & Welcomes", body: "Use {user} to mention the member, {user.tag} for username, {user.id} for Discord ID, {server} for server name, and {membercount} for live member count." },
        { title: "Moderation Case Variables", tag: "Mod Logs", body: "Available in mod-log templates: {case} (Case ID), {action} (Warn, Mute, Kick, Ban), {moderator} (Staff mention), {reason} (Logged reason), and {duration} (Length)." }
      ]
    },
    {
      id: "billing",
      name: "Billing & Premium",
      items: [
        { title: "Premium Plans", tag: "Subscriptions", body: "Upgrade any server with Monthly ($4.99/mo), Yearly ($39.99/yr), or Lifetime ($79.99 one-time) plans for higher AutoMod limits, Roblox Group Sync, and priority support." },
        { title: "Activating & Transferring Licenses", tag: "Dashboard", body: "Manage your active server subscriptions anytime from the Dashboard or transfer a license to a new server with one click." }
      ]
    },
    {
      id: "troubleshooting",
      name: "Troubleshooting",
      items: [
        { title: "Slash Commands Not Showing Up", tag: "Discord Cache", body: "Press Ctrl + R (or Cmd + R on Mac) to refresh your Discord client cache, and ensure the bot has Use Application Commands permission." },
        { title: "Bot Cannot Mute or Ban a User", tag: "Hierarchy", body: "Verify the target user does not have Administrator permissions and that the bot's highest role sits above the target user's highest role." }
      ]
    },
    {
      id: "roadmap",
      name: "Roadmap & Upcoming",
      items: [
        { title: "Moderation Points & Auto-Punishments", tag: "Coming Soon", body: "We are rebuilding the Prism Premium Moderation Points and Auto-Escalation engine from the ground up with configurable point weights, automatic expiration decay, and custom threshold actions." },
        { title: "Web Dashboard Configuration Sync", tag: "In Progress", body: "Live web editing for AutoMod rules, welcome cards, and moderation case history inside prismbot.xyz/dashboard." }
      ]
    }
  ],
  changelog: [
    { version: "v2.4.0", date: "December 24, 2026", bot: "Prism Premium", badge: "IMPROVED", title: "Streamlined Moderation Suite & Branding Refresh", changes: ["Removed legacy ER:LC & Session commands (/erlc, /session, /sessionsetup, /sessionshutdown).", "Marked Moderation Points & Auto-Escalation as Coming Soon while the new system is being built.", "Rolled out the new folded-ribbon Prism Premium icon."] },
    { version: "v2.3.5", date: "December 24, 2026", bot: "Website", badge: "NEW", title: "Launched Docs & Changelog Hub", changes: ["Added the interactive Docs & Changelog hub to prismbot.xyz with live search, module guides, and release notes.", "Cleaned up the command directory to reflect active modules."] },
    { version: "v2.3.0", date: "December 18, 2026", bot: "Prismapalooza", badge: "NEW", title: "Economy & Mini-Games Update", changes: ["Optimized SQLite query caching for server leaderboards and daily streaks.", "Refined command responses for cleaner embed rendering."] },
    { version: "v2.2.0", date: "December 10, 2026", bot: "Prism", badge: "FIX", title: "AutoMod & Case Audit Improvements", changes: ["Improved link and mass-mention detection accuracy.", "Fixed edge cases when clearing individual case IDs via /clearcases."] }
  ]
};
