const PRISM_BOTS = {
  "prism": {
    "id": "prism",
    "online": true,
    "name": "Prism",
    "badgeText": "Moderation & Security",
    "shortDesc": "All-in-one moderation, AutoMod, raid security, logging, Roblox group sync, and ER:LC private server tools.",
    "tagline": "Server Security, Moderation, Roblox & ER:LC Management",
    "logo": "/assets/prism-logo.svg",
    "modules": [
      {
        "id": "moderation",
        "name": "Moderation & Cases",
        "tier": "standard",
        "desc": "Case-tracked punishments, channel lockdowns, slowmode, and staff management.",
        "toggles": [
          "DM User on Punishment",
          "Auto-Delete Mod Command",
          "Require Case Reason",
          "Log All Cases"
        ],
        "commands": [
          {
            "name": "/warn",
            "tier": "standard",
            "desc": "Warn a member and record a case ID."
          },
          {
            "name": "/delwarn",
            "tier": "standard",
            "desc": "Remove a warning case from a user."
          },
          {
            "name": "/note",
            "tier": "standard",
            "desc": "Add a private moderator note to a member."
          },
          {
            "name": "/mute",
            "tier": "standard",
            "desc": "Timeout or mute a member with a reason."
          },
          {
            "name": "/kick",
            "tier": "standard",
            "desc": "Kick a member from the server."
          },
          {
            "name": "/ban",
            "tier": "standard",
            "desc": "Ban a member and log the case."
          },
          {
            "name": "/purge",
            "tier": "standard",
            "desc": "Bulk delete messages in a channel."
          },
          {
            "name": "/lockall",
            "tier": "standard",
            "desc": "Lock all public channels during an emergency."
          }
        ]
      },
      {
        "id": "automod",
        "name": "Automoderation",
        "tier": "standard",
        "desc": "Instant rule enforcement against spam, invites, bad words, and mention floods.",
        "toggles": [
          "Anti-Spam & Flood",
          "Invite Link Blocker",
          "Bad Word Filter",
          "Mass Mention Shield"
        ],
        "commands": [
          {
            "name": "/automod enable",
            "tier": "standard",
            "desc": "Enable AutoMod."
          },
          {
            "name": "/automod disable",
            "tier": "standard",
            "desc": "Disable AutoMod."
          },
          {
            "name": "/automod list",
            "tier": "standard",
            "desc": "View all AutoMod filters."
          },
          {
            "name": "/automod toggle",
            "tier": "standard",
            "desc": "Toggle an AutoMod filter."
          },
          {
            "name": "/automod toggle-extra",
            "tier": "standard",
            "desc": "Toggle extra Premium filters."
          },
          {
            "name": "/automod enableall",
            "tier": "standard",
            "desc": "Turn on ALL filters at once."
          },
          {
            "name": "/automod disableall",
            "tier": "standard",
            "desc": "Turn off all filters at once."
          },
          {
            "name": "/automod badwords",
            "tier": "standard",
            "desc": "Manage blocked words."
          },
          {
            "name": "/automod whitelist",
            "tier": "standard",
            "desc": "Allow domains through Links filter."
          },
          {
            "name": "/automod gifrole",
            "tier": "standard",
            "desc": "Allow roles to send GIFs."
          },
          {
            "name": "/automod limits",
            "tier": "standard",
            "desc": "Customize filter trigger limits."
          },
          {
            "name": "/automod message",
            "tier": "premium",
            "desc": "Customize filter warning message."
          },
          {
            "name": "/automod message-extra",
            "tier": "premium",
            "desc": "Customize extra filter warning message."
          },
          {
            "name": "/automod test",
            "tier": "standard",
            "desc": "Test an AutoMod filter."
          },
          {
            "name": "/testfilter",
            "tier": "standard",
            "desc": "Test a message against Prism AutoMod."
          },
          {
            "name": "/autoslowmode",
            "tier": "premium",
            "desc": "Auto-adjust slowmode by chat speed."
          }
        ]
      },
      {
        "id": "security",
        "name": "Security & Staff",
        "tier": "standard",
        "desc": "Protect your server against raids, young accounts, and track staff promotions & infractions.",
        "toggles": [
          "Anti-Raid Join Gate",
          "Minimum Account Age Check",
          "Staff Promotion Logs",
          "Infraction Tracking"
        ],
        "commands": [
          {
            "name": "/raidmode",
            "tier": "standard",
            "desc": "Activate raid protection during join surges."
          },
          {
            "name": "/minage",
            "tier": "standard",
            "desc": "Require a minimum Discord account age to join."
          },
          {
            "name": "/promote",
            "tier": "standard",
            "desc": "Promote a staff member and log the rank change."
          },
          {
            "name": "/infract",
            "tier": "standard",
            "desc": "Issue a formal staff infraction."
          }
        ]
      },
      {
        "id": "logging",
        "name": "Logging",
        "tier": "standard",
        "desc": "Full audit trail of message edits, deletes, role changes, and member activity.",
        "toggles": [
          "Bulk Message Delete",
          "Message Delete",
          "Message Edit",
          "Command Logs",
          "Member Join/Leave",
          "Role Updates"
        ],
        "commands": [
          {
            "name": "/logssetup",
            "tier": "standard",
            "desc": "Configure audit and moderation log channels."
          },
          {
            "name": "/modlogs",
            "tier": "standard",
            "desc": "Look up moderation history for any member."
          },
          {
            "name": "/snipe",
            "tier": "standard",
            "desc": "View the last deleted message in a channel."
          }
        ]
      },
      {
        "id": "welcome",
        "name": "Welcome & Role Management",
        "tier": "standard",
        "desc": "Greet new members with custom embeds, auto-roles, and self-assign reaction role panels.",
        "toggles": [
          "Welcome Embed Cards",
          "Auto-Role on Join",
          "Reaction Role Buttons",
          "Server Member Counter"
        ],
        "commands": [
          {
            "name": "/welcome",
            "tier": "standard",
            "desc": "Configure custom welcome messages and embeds."
          },
          {
            "name": "/autorole",
            "tier": "standard",
            "desc": "Assign automatic roles when new members join."
          },
          {
            "name": "/reactionrole",
            "tier": "standard",
            "desc": "Create interactive self-assign role panels."
          }
        ]
      },
      {
        "id": "utility",
        "name": "Utility & Setup",
        "tier": "standard",
        "desc": "Guided /setup wizard, giveaways, starboard, suggestions, embeds, and reminders.",
        "toggles": [
          "Guided /setup Wizard",
          "Starboard Highlights",
          "Community Suggestions",
          "Timed Giveaways"
        ],
        "commands": [
          {
            "name": "/setup",
            "tier": "standard",
            "desc": "Run the guided one-command server setup wizard."
          },
          {
            "name": "/starboard",
            "tier": "standard",
            "desc": "Configure starboard channel and threshold."
          },
          {
            "name": "/giveaway",
            "tier": "standard",
            "desc": "Start or manage server giveaways."
          },
          {
            "name": "/info",
            "tier": "standard",
            "desc": "View Prism status, invite, and website links."
          },
          {
            "name": "/suggest",
            "tier": "standard",
            "desc": "Submit a suggestion to the server."
          }
        ]
      },
      {
        "id": "roblox",
        "name": "Roblox & Group Sync",
        "tier": "premium",
        "desc": "Roblox account verification panels, group rank role sync, group locks, and live shout alerts.",
        "toggles": [
          "Roblox Verification Panel",
          "Auto Group Rank Sync",
          "Group Role Locks",
          "Live Group Shout Feed"
        ],
        "commands": [
          {
            "name": "/verify",
            "tier": "premium",
            "desc": "Verify and link your Roblox account."
          },
          {
            "name": "/verifychannel",
            "tier": "premium",
            "desc": "Post a persistent Roblox verification panel."
          },
          {
            "name": "/groupbind",
            "tier": "premium",
            "desc": "Bind Roblox group ranks to Discord roles & shouts."
          },
          {
            "name": "/grouplock",
            "tier": "premium",
            "desc": "Require Roblox group membership for specific roles."
          }
        ]
      },
      {
        "id": "erlc",
        "comingSoon": true,
        "name": "ER:LC Private Server & Sessions",
        "tier": "premium",
        "desc": "PRC API live server control, sticky session status boards, and session start/boost/poll workflows.",
        "toggles": [
          "PRC API Live Player Sync",
          "Sticky Live Session Board",
          "Session Start/Boost/Poll Alerts",
          "Remote Server Logs"
        ],
        "commands": [
          {
            "name": "/erlc setup",
            "tier": "premium",
            "desc": "Connect your ER:LC private server via PRC API."
          },
          {
            "name": "/erlc players",
            "tier": "standard",
            "desc": "List players currently in your ER:LC server."
          },
          {
            "name": "/sessionsetup",
            "tier": "premium",
            "desc": "Configure the sticky live session status embed."
          },
          {
            "name": "/session",
            "tier": "premium",
            "desc": "Start, boost, remind, poll, or shut down a session."
          }
        ]
      },
      {
        "id": "forms_appeals",
        "name": "Advanced AutoMod, Anti-Nuke & Forms",
        "tier": "premium",
        "desc": "Advanced AutoMod rules, anti-nuke & snapshot protection, ban appeals, custom forms, and custom bot profile.",
        "toggles": [
          "In-Discord Ban Appeal Portal",
          "Custom Application Forms",
          "Ban Evader Alt Scanner",
          "Per-Server Bot Avatar & Banner"
        ],
        "commands": [
          {
            "name": "/banappeal setup",
            "tier": "premium",
            "desc": "Set up an in-Discord ban appeal portal & docket."
          },
          {
            "name": "/forms create",
            "tier": "premium",
            "desc": "Create a custom application form."
          },
          {
            "name": "/banevaders",
            "tier": "premium",
            "desc": "Scan for suspected ban-evading alt accounts."
          },
          {
            "name": "/botprofile",
            "tier": "premium",
            "desc": "Customize Prism's avatar, banner, and nickname per server."
          }
        ]
      },
      {
        "id": "quarantine-shield",
        "comingSoon": true,
        "name": "Quarantine & Threat Isolation",
        "tier": "standard",
        "desc": "Isolate flagged users and strip dangerous roles automatically.",
        "toggles": [
          "Auto-Role Strip",
          "Quarantine Lock"
        ],
        "commands": []
      },
      {
        "id": "escalation-rules",
        "comingSoon": true,
        "name": "Visual Escalation & Auto-Punish",
        "tier": "premium",
        "desc": "Automate warning thresholds, member reports, and adaptive slowmode.",
        "toggles": [
          "Point Thresholds",
          "Member Reports"
        ],
        "commands": []
      },
      {
        "id": "custom-profile-tags",
        "comingSoon": true,
        "name": "Custom Bot Profile & Auto-Responders",
        "tier": "premium",
        "desc": "Edit Prism avatar, banner, nickname, and custom tag commands per server.",
        "toggles": [
          "Custom Avatar & Banner",
          "Auto-Responders"
        ],
        "commands": []
      },
      {
        "id": "free-tags-welcome",
        "comingSoon": true,
        "name": "Custom Server Tags & Welcome Cards",
        "tier": "standard",
        "desc": "Create custom FAQ tags, quick-reply commands, and clean member welcome cards for free.",
        "toggles": [
          "Custom FAQ Tags",
          "Welcome & Leave Cards"
        ],
        "commands": []
      },
      {
        "id": "free-tags-welcome",
        "comingSoon": true,
        "name": "Custom Server Tags & Welcome Cards",
        "tier": "standard",
        "desc": "Create custom FAQ tags, quick-reply commands, and clean member welcome cards for free.",
        "toggles": [
          "Custom FAQ Tags",
          "Welcome & Leave Cards"
        ],
        "commands": []
      },
      {
        "id": "starboard",
        "name": "Starboard",
        "tier": "standard",
        "desc": "Highlight top-starred community messages in a dedicated starboard showcase channel.",
        "toggles": [
          "Star Threshold",
          "Self-Star Block"
        ],
        "commands": [
          {
            "name": "/starboard setup",
            "tier": "standard",
            "desc": "Set the starboard channel and star threshold."
          },
          {
            "name": "/starboard disable",
            "tier": "standard",
            "desc": "Disable starboard tracking."
          }
        ]
      },
      {
        "id": "reaction-roles",
        "name": "Reaction Roles",
        "tier": "standard",
        "desc": "Let members self-assign roles via clean button panels and reaction menus.",
        "toggles": [
          "Button Role Panels",
          "Unique Role Mode"
        ],
        "commands": [
          {
            "name": "/reactionrole create",
            "tier": "standard",
            "desc": "Create a self-assignable role panel."
          },
          {
            "name": "/reactionrole remove",
            "tier": "standard",
            "desc": "Remove a role button from a panel."
          }
        ]
      }
    ]
  },
  "prismapalooza": {
    "id": "prismapalooza",
    "online": true,
    "name": "Prismapalooza",
    "badgeText": "Economy & Mini-Games",
    "shortDesc": "Engage your community with wallet & bank economies, daily streaks, server shops, and 11 interactive mini-games.",
    "tagline": "Eco-Friendly Server Economy, Jobs, Shops & Mini-Games",
    "logo": "/assets/prismapalooza-logo.png",
    "modules": [
      {
        "id": "economy",
        "name": "Core Economy & Banking",
        "tier": "standard",
        "desc": "Wallet and bank balances, daily/weekly/monthly claims, work shifts, trading, and leaderboards.",
        "toggles": [
          "Wallet & Bank Protection",
          "Daily/Weekly/Monthly Streaks",
          "Player-to-Player Transfers",
          "Networth Leaderboard"
        ],
        "commands": [
          {
            "name": "/balance",
            "tier": "standard",
            "desc": "Check your wallet, bank, and networth rank."
          },
          {
            "name": "/daily",
            "tier": "standard",
            "desc": "Claim your daily coin payout."
          },
          {
            "name": "/work",
            "tier": "standard",
            "desc": "Complete a work shift for coins."
          },
          {
            "name": "/pay",
            "tier": "standard",
            "desc": "Send coins to another member."
          },
          {
            "name": "/leaderboard",
            "tier": "standard",
            "desc": "View the richest members in the server."
          }
        ]
      },
      {
        "id": "minigames",
        "name": "Mini-Games & Quests",
        "tier": "standard",
        "desc": "11 non-gambling interactive mini-games including fishing, mining, hunting, trivia, and duels.",
        "toggles": [
          "Fish, Mine, Hunt & Dig Loops",
          "Trivia, Scramble & Math",
          "Friendly Player Duels",
          "Milestone Achievements"
        ],
        "commands": [
          {
            "name": "/fish",
            "tier": "standard",
            "desc": "Cast a line to catch fish and rare loot."
          },
          {
            "name": "/mine",
            "tier": "standard",
            "desc": "Mine ores and gems for coins."
          },
          {
            "name": "/trivia",
            "tier": "standard",
            "desc": "Answer trivia questions for coins."
          },
          {
            "name": "/duel",
            "tier": "standard",
            "desc": "Challenge another member to a friendly duel."
          }
        ]
      },
      {
        "id": "shop",
        "name": "Server Shop & Inventory",
        "tier": "standard",
        "desc": "Create store items, grant role rewards, manage inventories, and gift items.",
        "toggles": [
          "Server Item Store",
          "Auto-Role Shop Rewards",
          "Usable Consumable Items",
          "Item Gifting"
        ],
        "commands": [
          {
            "name": "/shop",
            "tier": "standard",
            "desc": "Browse available items and role rewards."
          },
          {
            "name": "/buy",
            "tier": "standard",
            "desc": "Purchase an item from the server store."
          },
          {
            "name": "/inventory",
            "tier": "standard",
            "desc": "View your owned items."
          },
          {
            "name": "/use",
            "tier": "standard",
            "desc": "Use or redeem an item from your inventory."
          }
        ]
      },
      {
        "id": "eco_premium",
        "name": "Custom Economy & Admin Suite",
        "tier": "premium",
        "desc": "Custom currency emoji, role income & multipliers, custom shop items, and bulk economy controls.",
        "toggles": [
          "Custom Currency Symbol",
          "Role Income & Multipliers",
          "Counting Channel Rewards",
          "Custom Server Bot Profile"
        ],
        "commands": [
          {
            "name": "/set-currency",
            "tier": "premium",
            "desc": "Customize your server's currency icon and name."
          },
          {
            "name": "/role-income",
            "tier": "premium",
            "desc": "Set automated role payouts and multipliers."
          },
          {
            "name": "/create-item",
            "tier": "premium",
            "desc": "Create custom shop items with role rewards."
          },
          {
            "name": "/pay-all",
            "tier": "premium",
            "desc": "Send a server-wide stimulus payout."
          },
          {
            "name": "/counting",
            "tier": "premium",
            "desc": "Configure a reward counting channel."
          }
        ]
      },
      {
        "id": "auction-trading",
        "comingSoon": true,
        "name": "Auction House & Safe Trading",
        "tier": "standard",
        "desc": "List rare items and pet gear for live server bidding or peer-to-peer trades.",
        "toggles": [
          "Live Auctions",
          "Safe Trade"
        ],
        "commands": []
      },
      {
        "id": "guilds-stock-market",
        "comingSoon": true,
        "name": "Guilds, Crews & Stock Market",
        "tier": "premium",
        "desc": "Form server crews with shared treasuries, dynamic stocks, and economy audit logs.",
        "toggles": [
          "Crew Treasury",
          "Server Stocks"
        ],
        "commands": []
      },
      {
        "id": "daily-quests-streaks",
        "comingSoon": true,
        "name": "Daily Quests & Streak Rewards",
        "tier": "standard",
        "desc": "Complete rotating daily economy challenges to build streak multipliers and unlock reward chests.",
        "toggles": [
          "Daily Quest Board",
          "Streak Multipliers"
        ],
        "commands": []
      },
      {
        "id": "daily-quests-streaks",
        "comingSoon": true,
        "name": "Daily Quests & Streak Rewards",
        "tier": "standard",
        "desc": "Complete rotating daily economy challenges to build streak multipliers and unlock reward chests.",
        "toggles": [
          "Daily Quest Board",
          "Streak Multipliers"
        ],
        "commands": []
      }
    ]
  }
};
window.PRISM_BOTS = PRISM_BOTS;
