// Every add-on on the site, in page order. The Grid lists them, each gets a page at /addons/<slug>,
// and the page slides follow this order (the last one's "Next add-on" loops to the first).
//
// Text supports **bold**. Section blocks are rendered by components/AddonSections.jsx:
//   items    pixel-art icons in a grid          { type: "items", items: [{ img, name, note }] }
//   renders  3D renders on a dark band          { type: "renders", items: [{ img, name }] }
//   figure   one picture with a caption         { type: "figure", img, alt, caption, pixel?, narrow? }
//   pair     two pictures side by side          { type: "pair", figures: [{ img, alt, caption, pixel? }] }
//   stats    big numbers                        { type: "stats", items: [{ value, label }] }
//   meters   labelled bars (0–100)              { type: "meters", items: [{ label, value, text }] }
//   features numbered list of short points      { type: "features", items: [{ title, text }] }
//   gunGuide Simple Arsenal's guns to click through (data/guns.js)  { type: "gunGuide" }
//   clips    points, each with a looping clip    { type: "clips", items: [{ title, text, clip, alt }] }
//   clip     one big looping clip                { type: "clip", clip, alt, caption }
//   materials  see-through pictures in a row     { type: "materials", items: [{ img, name, alt }] }
//   problem  one highlighted sentence            { type: "problem", text }
//   callout  dashed note                         { type: "callout", text }
//
// installArt: a picture of the install steps instead of the usual text (tools/build_packs.py).
// premium: for an add-on with a Base and a Premium Pack whose `downloads` are the Premium one (components/Premium.jsx).
// clip: a name from tools/build_clips.py (public/clips/<name>.mp4). stats: the "At a glance" numbers, left out without them.
// shortcut: a short address that opens the add-on's page, like wardenmods.com/guns.
// downloads: { res, bhv } are the direct pack links shown in the download bar that pins under the header
// (components/DownloadBar.jsx). Without them the bar points to the add-on's MCPEDL or CurseForge page.
// video: { id, date, title, poster } is the add-on's YouTube video, played on its page. Without one the page shows `cover`.
// seo: { title, description } is what search results and link previews show (about 60 and 155 characters at most).
// Its preview image is public/img/og/<slug>.jpg, made by tools/build_og.py.
// faq: [{ q, a }] are the add-on's own questions; components/Faq.jsx adds the ones every page shares.
// cover is the key art (collection cards, add-on page); tile/tileFocus optionally override it on the bento.

const img = (path) => `${import.meta.env.BASE_URL}img/${path}`;

const CF = "https://www.curseforge.com/minecraft-bedrock/addons/";
const DL = "https://mcpedl.com/";

export const addons = [
  {
    slug: "minecraft-fortify",
    tile: img("fortify/tile.webp"),
    name: "Minecraft Fortify",
    eyebrow: "Equipment Overhaul · 10 Armor Sets",
    blurb: "Ten themed armor sets, each with a signature weapon, its own abilities, and new materials to find.",
    cover: img("fortify/cover.webp"),
    coverAlt: "Fortify Reworked key art: red and green armored fighters with a FREE download badge",
    banner: img("fortify/banner.webp"),
    bannerAlt: "Minecraft Fortify title over four armored fighters in themed arenas",
    bannerFocus: "50% 0%",
    theme: {
      light: { accent: "#b7791f", soft: "#fdf3d8", ink: "#6b4a0d", tile: "#fdf3d8", deep: "#2a2008" },
      dark: { accent: "#f6c453", soft: "#2b2109", ink: "#fde9b0", tile: "#241b07", eyebrow: "#ffd479" },
    },
    seo: {
      title: "Minecraft Fortify: 10 Armor Sets & Weapons Addon for Bedrock",
      description: "Free Minecraft Bedrock addon with ten themed armor sets, each with its own ability and signature weapon, from the Nexus Bow to the Reaper Scythe.",
    },
    title: "Minecraft Fortify: ten armor sets, ten signature weapons",
    lede: "Fortify fixes Minecraft's flat gear progression. Every set has its own look, its own ability, and a weapon built around it, from a bow that summons orbs to a scythe that hits through armor.",
    video: { id: "6IMsv7a951Q", date: "2024-08-08T07:00:25-07:00", title: "BEST FREE 2026 Minecraft Bedrock Mod!! – Minecraft Fortify Reworked Download", poster: img("videos/minecraft-fortify.webp") },
    links: { curseforge: CF + "minecraft-fortify", mcpedl: DL + "minecraft-fortify/" },
    downloads: {
      res: "https://bstlar.com/2l/Fortify_Reworked_RES_v1.0.2",
      bhv: "https://bstlar.com/2l/Fortify_Reworked_BHV_v1.0.2",
    },
    stats: [
      { value: "10", label: "armor sets, each with a set bonus" },
      { value: "10", label: "signature weapons with first-person animations" },
      { value: "III", label: "levels of the new Ability Damage enchantment" },
    ],
    faq: [
      { q: "What armor sets are in Minecraft Fortify?", a: "Ten: Nexus, Reaper, Aetherite, Warden, Phantom, Glowing Obsidian, Gilded Netherite, Copper, Amethyst, and Emerald. Each one has its own set bonus." },
      { q: "Does Minecraft Fortify need experiments turned on?", a: "Yes. Turn on Custom Biomes and Beta APIs in your world's experiments, and add both packs." },
    ],
    sections: [
      {
        id: "weapons",
        num: "01 · Arsenal",
        title: "One signature weapon per set",
        body: [
          "Instead of ten more swords, every set brings a weapon that plays differently. Charge the Nexus Bow, sweep with the Reaper Scythe, or close the distance with the Amethyst Spear.",
        ],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("fortify/nexus-bow.webp"), name: "Nexus Bow", note: "Charged orb volleys" },
              { img: img("fortify/reaper-scythe.webp"), name: "Reaper Scythe", note: "True damage sweeps" },
              { img: img("fortify/aetherite-greatsword.webp"), name: "Aetherite Greatsword", note: "Slow, heavy cleaves" },
              { img: img("fortify/echo-staff.webp"), name: "Echo Staff", note: "Directional sonic blast" },
              { img: img("fortify/glowing-battleaxe.webp"), name: "Obsidian Battleaxe", note: "Shield-breaking hits" },
              { img: img("fortify/gilded-mace.webp"), name: "Gilded Morningstar", note: "Stuns on impact" },
              { img: img("fortify/copper-hammer.webp"), name: "Copper Hammer", note: "Area knockback" },
              { img: img("fortify/amethyst-spear.webp"), name: "Amethyst Spear", note: "Long reach thrusts" },
              { img: img("fortify/emerald-dagger.webp"), name: "Emerald Dagger", note: "Fast, light strikes" },
            ],
          },
        ],
      },
      {
        id: "sets",
        num: "02 · The sets",
        title: "Ten looks, ten playstyles",
        body: [
          "Each set is tuned around one idea. Warden armor tracks nearby mobs, Phantom armor hides you, Reaper armor feeds on souls, and Aetherite trades speed for raw defense.",
        ],
        blocks: [
          {
            type: "renders",
            items: [
              { img: img("fortify/set-nexus.webp"), name: "Nexus" },
              { img: img("fortify/set-reaper.webp"), name: "Reaper" },
              { img: img("fortify/set-aetherite.webp"), name: "Aetherite" },
              { img: img("fortify/set-warden.webp"), name: "Warden" },
              { img: img("fortify/set-phantom.webp"), name: "Phantom" },
              { img: img("fortify/set-glowing.webp"), name: "Glowing Obsidian" },
              { img: img("fortify/set-gilded.webp"), name: "Gilded Netherite" },
              { img: img("fortify/set-copper.webp"), name: "Copper" },
              { img: img("fortify/set-amethyst.webp"), name: "Amethyst" },
              { img: img("fortify/set-emerald.webp"), name: "Emerald" },
            ],
          },
        ],
      },
      {
        id: "tooltips",
        num: "03 · In-game UX",
        title: "Every stat, right in the tooltip",
        body: [
          "No wiki tab needed. Hover any Fortify weapon and its tooltip shows damage, windup, cooldown, and special effects, each tagged with a small pixel-art icon.",
        ],
        blocks: [
          {
            type: "items",
            small: true,
            items: [
              { img: img("icons/attack.webp"), name: "Damage", note: "Per hit" },
              { img: img("icons/windup.webp"), name: "Windup", note: "Charge time" },
              { img: img("icons/cooldown.webp"), name: "Cooldown", note: "Between uses" },
              { img: img("icons/duration.webp"), name: "Duration", note: "Effect length" },
              { img: img("icons/stun.webp"), name: "Stun", note: "Freezes targets" },
              { img: img("icons/poison.webp"), name: "Poison", note: "Damage over time" },
            ],
          },
          {
            type: "figure",
            narrow: true,
            pixel: true,
            img: img("fortify/tooltip.webp"),
            alt: "Nexus Bow tooltip listing its normal attack and armor-linked special effect, each line tagged with a stat icon",
            caption: "**The Nexus Bow tooltip.** Normal attack and set-bonus effect, each line with its own icon.",
          },
        ],
      },
      {
        id: "materials",
        num: "04 · Progression",
        title: "New materials worth exploring for",
        body: [
          "Sets are earned, not just crafted. Mine Aetherium deep underground, collect Reaper Essence from the Reaper Skeleton, and unlock upgrades with custom smithing templates.",
        ],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("fortify/aetherium-crystal.webp"), name: "Aetherium Crystal", note: "Mined deep below" },
              { img: img("fortify/reaper-essence.webp"), name: "Reaper Essence", note: "Dropped by the Reaper" },
              { img: img("fortify/nexus-slate.webp"), name: "Nexus Slate", note: "Bow and armor base" },
              { img: img("fortify/reaper-template.webp"), name: "Reaper Template", note: "Smithing upgrade" },
            ],
          },
          {
            type: "pair",
            figures: [
              { img: img("fortify/aetherite-ore.webp"), alt: "Aetherium ore veins highlighted in a dark cave", caption: "**Aetherium ore** hides in the deepest caves." },
              { img: img("fortify/reaper-scene.webp"), alt: "Reaper Skeletons gathering in a crimson Nether forest", caption: "**Reaper Skeletons** roam the Nether." },
            ],
          },
          { type: "callout", text: "**Setup:** add both the behavior and resource packs, then turn on **Custom Biomes** and **Beta APIs** in your world's experiments." },
        ],
      },
    ],
  },

  {
    slug: "simple-arsenal",
    shortcut: "guns",
    // The newest version that the download buttons lead to. Simple Arsenal's tools/publish_release.py raises it with every release. null shows none
    version: "0.7",
    tile: img("arsenal/tile.webp"),
    tileFocus: "50% 0%",
    name: "Simple Arsenal",
    eyebrow: "3D Guns · Headshots · 1200 RPM",
    blurb: "3D guns with headshots, recoil, smooth reloads, and full-auto fire up to 1200 RPM.",
    cover: img("arsenal/cover.webp"),
    coverAlt: "Simple Arsenal key art: an AK-47 fires beside a stack of the add-on's ten other guns",
    banner: img("arsenal/banner.webp"),
    bannerAlt: "An AK-47 fires past a stack of Simple Arsenal's other guns in a shower of sparks",
    bannerFocus: "50% 18%",
    theme: {
      light: { accent: "#c2410c", soft: "#ffedd5", ink: "#7c2d12", tile: "#ffedd5", deep: "#2a1308" },
      dark: { accent: "#fb923c", soft: "#2e1407", ink: "#fed7aa", tile: "#271107", eyebrow: "#ffa66b" },
    },
    seo: {
      title: "Simple Arsenal: 3D Guns Addon for Minecraft Bedrock",
      description: "Free gun addon for Minecraft Bedrock: AK-47, AR-15, P90, AWM, and more in 3D, with headshots, recoil, and smooth reloads. No experimental toggles.",
    },
    title: "Simple Arsenal Premium: 3D guns that feel right in Minecraft",
    lede: "Real 3D models, headshots, recoil, and reloads that flow. Simple Arsenal is my most downloaded add-on by far, built so that firing a gun in Bedrock feels as good as it looks.",
    video: { id: "B-Euqbo0Tuk", date: "2025-04-18T04:00:26-07:00", title: "Simple Arsenal 3D Guns Addon NEW CRAFTING UPDATE", poster: img("videos/simple-arsenal.webp") },
    links: { curseforge: CF + "simple-arsenal", mcpedl: DL + "simple-arsenal/", github: "https://github.com/Redstoneweewee/Simple-Arsenal" },
    downloads: { res: "https://bstlar.com/2l/ArsenalRYT", bhv: "https://bstlar.com/2l/ArsenalBYT" },
    premium: {
      text: "All 11 guns, plus survival crafting: build your guns, magazines, and ammo at the **Firearms Workbench**. The Base Pack can't do that.",
      clip: "premium",
      clipAlt: "Clicking Craft at the Firearms Workbench, then holding the new AK-47",
      cards: {
        premium: { img: "arsenal/pack-premium.webp", alt: "Free Premium Pack, guns and survival: all 11 guns, new v0.7 animations, and crafting guns, magazines, and ammo in survival. Get it free." },
        base: { img: "arsenal/pack-base.webp", alt: "Base Pack, just the guns: all 11 guns and new v0.7 animations, but no crafting of guns, magazines, or ammo. Get Base on CurseForge." },
      },
    },
    installArt: {
      src: img("arsenal/steps-install.webp"),
      alt: "1. Download: get both files. 2. Open: Minecraft imports them. 3. Activate: turn both on and play.",
    },
    faq: [
      { q: "What guns are in Simple Arsenal?", a: "The AK-47, AKM, AR-15, M4A1, HK417, P90, UMP-45, MK13, AWM, Remington 870, and Desert Eagle." },
      { q: "Is this the Premium or the Base Pack?", a: "The downloads on this page are the Premium Pack, and it's free. It has everything in the Base Pack, and it can craft guns, magazines, and ammo in survival." },
      { q: "How do you craft guns in survival?", a: "Mine Aluminum and Titanium, then build guns, magazines, and ammo at the Firearms Workbench. Crafting needs the free Premium Pack." },
      { q: "Does Simple Arsenal need experiments turned on?", a: "No. It works without any experimental toggles." },
    ],
    sections: [
      {
        id: "crafting",
        num: "01 · Survival",
        title: "Mine it, craft it, load it",
        body: [
          "Guns belong in survival. Mine **Aluminum** and **Titanium**, then build your guns, magazines, and ammo at the **Firearms Workbench**.",
        ],
        blocks: [
          {
            type: "materials",
            items: [
              { img: img("arsenal/material-aluminum.webp"), name: "Aluminum", alt: "A block of aluminum ore and an aluminum ingot" },
              { img: img("arsenal/material-titanium.webp"), name: "Titanium", alt: "A block of titanium ore and a titanium ingot" },
              { img: img("arsenal/material-workbench.webp"), name: "Firearms Workbench", alt: "The Firearms Workbench, with tools on its shelves" },
            ],
          },
          {
            type: "clip",
            clip: "crafting",
            alt: "Browsing the M4A1, MK13, and Desert Eagle at the Firearms Workbench, then crafting an AK-47",
            caption: "**At the workbench.** Pick a gun, see its stats and what it needs, and craft it. Crafting needs the free Premium Pack.",
          },
        ],
      },
      {
        id: "guns",
        num: "02 · The guns",
        title: "Rifles, SMGs, snipers, and more",
        body: ["Every gun has its own 3D model, sound, fire rate, and magazine, from the compact P90 to the long-barreled AWM. Pick one to see it fire, how it performs, and what it takes to craft."],
        blocks: [
          { type: "gunGuide" },
        ],
      },
      {
        id: "feel",
        num: "03 · Game feel",
        title: "The small things that make a gun feel real",
        body: ["Most gun add-ons stop at a model and a projectile. Simple Arsenal layers the details players notice in the first ten seconds."],
        blocks: [
          {
            type: "clips",
            items: [
              { title: "Headshots", text: "Aim high for bonus damage on every mob.", clip: "headshot", alt: "An AK-47's red dot on a husk's head, and the shot that kills it" },
              { title: "Recoil and spread", text: "Sustained fire climbs, so short bursts win fights.", clip: "spread", alt: "A P90 emptying into a target through its sight, then the bullet holes spread over the target up close" },
              { title: "Tactical reloads", text: "Reload early and keep the round in the chamber.", clip: "reload", alt: "An AK-47 fires 10 of its 30 rounds, waits, and gets a fresh magazine with 20 still left" },
              { title: "Muzzle flash and shells", text: "Every shot flashes and ejects a casing.", clip: "flash", alt: "An AK-47 firing at husks, with muzzle flashes and flying casings" },
              { title: "Directional sound", text: "Hear where shots come from in multiplayer.", clip: "sound", alt: "A player fires an AK-47, rings of sound spread over the ground, and a second player turns around as they arrive" },
              { title: "Scopes", text: "Look through a working ACOG or sniper scope. The MK13's zooms in even closer.", clip: "scopes", alt: "Aiming at a target through the HK417's ACOG, then through the MK13's sniper scope, which zooms in further" },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "warden-equipment",
    tile: img("warden/banner.webp"),
    tileFocus: "50% 30%",
    name: "Warden Equipment",
    eyebrow: "Warden Armor · Echo Tools · Staff",
    blurb: "Armor that tracks nearby mobs, echo tools, and a staff that fires a sonic blast.",
    cover: img("warden/cover.webp"),
    coverAlt: "Warden Armor and Echo Tools key art: an armored player raising the Echo Staff in the Deep Dark",
    banner: img("warden/banner.webp"),
    bannerAlt: "A player in Warden armor surrounded by glowing sculk particles",
    bannerFocus: "50% 35%",
    theme: {
      light: { accent: "#0e7490", soft: "#e0f7fa", ink: "#164e63", tile: "#e0f7fa", deep: "#06222b" },
      dark: { accent: "#22d3ee", soft: "#072a33", ink: "#cffafe", tile: "#06222b", eyebrow: "#5ee7f7" },
    },
    seo: {
      title: "Warden Armor, Echo Tools & Staff Addon for Minecraft Bedrock",
      description: "Free Minecraft Bedrock addon: Warden armor with Night Vision that senses nearby mobs, Echo tools that outlast netherite, and a sonic boom staff.",
    },
    title: "Warden Equipment: gear made from the Deep Dark's boss",
    lede: "Beat the Warden and wear it. Warden armor lets you see in the dark and senses every mob around you, Echo tools outlast netherite, and the Echo Staff borrows the Warden's own sonic boom.",
    video: { id: "kiCVzq_sTIY", date: "2022-07-18T05:46:09-07:00", title: "WARDEN ARMOR & Echo Staff Mod/Addon!!", poster: img("videos/warden-equipment.webp") },
    links: { curseforge: CF + "warden-armor-echo-tools-and-staff-addon", mcpedl: DL + "warden-armor-echo-tools-and-staff-addon/" },
    stats: [
      { value: "25", label: "block radius pinged by the full-set echo" },
      { value: "3122", label: "durability on every Echo tool" },
      { value: "10", label: "magic damage per Echo Staff blast" },
    ],
    faq: [
      { q: "What does Warden armor do?", a: "The full set gives you permanent Night Vision, blocks Darkness and Blindness, and outlines every mob within 25 blocks." },
      { q: "How do you repair Warden armor?", a: "Use an anvil. A Warden Heart repairs it fully, an Echo Shard two thirds, and a Warden Tendril one third." },
      { q: "How does the Echo Staff work?", a: "Right-click to charge and fire a sonic blast that goes through blocks without breaking them. It deals 10 magic damage to mobs and has a 10 second cooldown." },
    ],
    sections: [
      {
        id: "armor",
        num: "01 · Warden armor",
        title: "See in the dark, sense what's coming",
        body: [
          "The full set gives permanent **Night Vision**, shrugs off Darkness and Blindness, and sends out an echo that outlines every mob within 25 blocks. Players stay hidden, so it's fair in multiplayer.",
        ],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("warden/helmet.webp"), name: "Warden Helmet", note: "5 armor" },
              { img: img("warden/chestplate.webp"), name: "Warden Chestplate", note: "11 armor" },
              { img: img("warden/leggings.webp"), name: "Warden Leggings", note: "8 armor" },
              { img: img("warden/boots.webp"), name: "Warden Boots", note: "4 armor" },
            ],
          },
          {
            type: "figure",
            narrow: true,
            pixel: true,
            img: img("warden/night-vision.webp"),
            alt: "Night Vision effect icon kept, Darkness and Blindness icons crossed out",
            caption: "**Effects at a glance.** Night Vision on, Darkness and Blindness off.",
          },
        ],
      },
      {
        id: "tools",
        num: "02 · Echo tools",
        title: "Tools that outlast netherite",
        body: ["Echo Shards finally have a use. Every Echo tool has 3122 durability, and the Echo Sword hits for 8."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("warden/sword.webp"), name: "Echo Sword", note: "8 damage" },
              { img: img("warden/pickaxe.webp"), name: "Echo Pickaxe", note: "3122 durability" },
              { img: img("warden/axe.webp"), name: "Echo Axe", note: "3122 durability" },
              { img: img("warden/shovel.webp"), name: "Echo Shovel", note: "3122 durability" },
              { img: img("warden/hoe.webp"), name: "Echo Hoe", note: "3122 durability" },
            ],
          },
        ],
      },
      {
        id: "staff",
        num: "03 · Echo Staff",
        title: "The Warden's sonic boom, in your hand",
        body: [
          "Right-click to charge and fire a blast that goes straight through blocks without breaking them. It steals XP from whatever it hits, so every fight pays for its own repairs.",
        ],
        blocks: [
          {
            type: "stats",
            items: [
              { value: "10", label: "magic damage to mobs (5 to players)" },
              { value: "10", label: "block range" },
              { value: "10s", label: "cooldown between blasts" },
            ],
          },
          {
            type: "figure",
            narrow: true,
            img: img("warden/staff-frame.webp"),
            alt: "The Echo Staff displayed in an item frame",
            caption: "**The Echo Staff.** Charges for 0.64 seconds, then fires.",
          },
        ],
      },
      {
        id: "repair",
        num: "04 · Loot & repair",
        title: "Every Warden kill drops the materials",
        body: ["The Warden always drops one **Warden Heart** and two **Warden Tendrils**. Repair your armor on an anvil with whatever you have."],
        blocks: [
          {
            type: "meters",
            items: [
              { label: "Warden Heart", value: 100, text: "Full repair" },
              { label: "Echo Shard", value: 66, text: "Two thirds" },
              { label: "Warden Tendril", value: 33, text: "One third" },
            ],
          },
          {
            type: "items",
            items: [
              { img: img("warden/heart.webp"), name: "Warden Heart", note: "1 per kill" },
              { img: img("warden/tendril.webp"), name: "Warden Tendril", note: "2 per kill" },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "armor-trims",
    name: "Armor Trims",
    eyebrow: "Armor Trims · 1000 Variants",
    blurb: "Find trim templates in the world's structures and style any armor 1000 different ways.",
    cover: img("trims/cover.webp"),
    coverAlt: "Armor Trims Addon key art with five trim templates over a bastion, end city, and ocean",
    banner: img("trims/banner.webp"),
    bannerAlt: "A sunken shipwreck in a calm ocean",
    bannerFocus: "50% 55%",
    theme: {
      light: { accent: "#4f46e5", soft: "#eef0ff", ink: "#312e81", tile: "#eef0ff", deep: "#14133a" },
      dark: { accent: "#a5b4fc", soft: "#1a1b45", ink: "#e0e7ff", tile: "#16163a", eyebrow: "#b4c0ff" },
    },
    seo: {
      title: "Armor Trims Addon for Minecraft Bedrock: 1000 Variants",
      description: "Free armor trims addon for Minecraft Bedrock. Find five trim templates in structures and combine them with nine materials for 1000 armor looks.",
    },
    title: "Armor Trims: make your armor look like yours",
    lede: "Explore, find a template, and trim your gear. Five trim patterns times nine materials across every armor type adds up to 1000 new looks, and it works alongside any other add-on.",
    links: { mcpedl: DL + "armor-trims-addon/" },
    stats: [
      { value: "1000", label: "armor variants" },
      { value: "5", label: "trim patterns to discover" },
      { value: "9", label: "trim materials, from copper to netherite" },
    ],
    faq: [
      { q: "Where do you find the armor trim templates?", a: "Coast is in shipwrecks, Eye in strongholds, Snout in bastions, Spire in end cities, and Ward in ancient cities." },
      { q: "How do you apply an armor trim?", a: "Craft a Trimming Table, then put in your armor, a template, and a material. The table shows the result before you commit." },
      { q: "Does Armor Trims work with other add-ons?", a: "Yes, it works alongside any other add-on." },
    ],
    sections: [
      {
        id: "patterns",
        num: "01 · Patterns",
        title: "Five trims, each hidden somewhere new",
        body: ["Every pattern is tied to a structure. The Coast trim waits in shipwrecks, Spire in end cities, and Snout in bastions."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("trims/coast-trim.webp"), name: "Coast", note: "Shipwrecks" },
              { img: img("trims/eye-trim.webp"), name: "Eye", note: "Strongholds" },
              { img: img("trims/snout-trim.webp"), name: "Snout", note: "Bastions" },
              { img: img("trims/spire-trim.webp"), name: "Spire", note: "End cities" },
              { img: img("trims/ward-trim.webp"), name: "Ward", note: "Ancient cities" },
            ],
          },
          {
            type: "renders",
            light: true,
            items: [
              { img: img("trims/coast-armor.webp"), name: "Coast" },
              { img: img("trims/eye-armor.webp"), name: "Eye" },
              { img: img("trims/snout-armor.webp"), name: "Snout" },
              { img: img("trims/spire-armor.webp"), name: "Spire" },
              { img: img("trims/ward-armor.webp"), name: "Ward" },
            ],
          },
        ],
      },
      {
        id: "trimming",
        num: "02 · Trimming",
        title: "One new block does it all",
        body: ["Craft a **Trimming Table**, drop in your armor, a template, and a material. The table previews the result before you commit."],
        blocks: [
          {
            type: "items",
            items: [{ img: img("trims/table.webp"), name: "Trimming Table", note: "Apply any trim" }],
          },
          {
            type: "pair",
            figures: [
              { img: img("trims/coast-location.webp"), alt: "Shipwreck chest holding a Coast armor trim template", caption: "**Coast template** found in a shipwreck chest." },
              { img: img("trims/spire-location.webp"), alt: "End city chest holding a Spire armor trim template", caption: "**Spire template** found in an end city." },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "copper-golem",
    tile: img("golem/banner.webp"),
    tileFocus: "50% 70%",
    name: "Copper Golem",
    eyebrow: "Mob · Tame · Oxidize · Scrape",
    blurb: "A tameable little golem that follows you, protects you, and slowly turns green.",
    cover: img("golem/cover.webp"),
    coverAlt: "Copper Golems key art: four golems at different oxidation stages",
    banner: img("golem/banner.webp"),
    bannerAlt: "Hundreds of copper golems lined up in a desert arena",
    bannerFocus: "50% 60%",
    theme: {
      light: { accent: "#0f766e", soft: "#dcf5f0", ink: "#134e4a", tile: "#dcf5f0", deep: "#082623" },
      dark: { accent: "#2dd4bf", soft: "#08302b", ink: "#ccfbf1", tile: "#072622", eyebrow: "#5eead4" },
    },
    seo: {
      title: "Copper Golem Addon for Minecraft Bedrock: Build & Tame",
      description: "Free copper golem addon for Minecraft Bedrock. Build a golem that follows, sits, and protects you, oxidizes over time, and shines again with an axe.",
    },
    title: "Copper Golem: a small friend that ages with your world",
    lede: "Build one from copper, and it's yours. Your golem follows you, sits when told, and defends you, while slowly oxidizing from shiny orange to green. Scrape it with an axe to turn back the clock.",
    video: { id: "mk8_NSblNsc", date: "2021-11-09T22:53:13-08:00", title: "How to make Cute Copper Golems in Minecraft Bedrock", poster: img("videos/copper-golem.webp") },
    links: { mcpedl: DL + "copper-golem-addon-2/" },
    stats: [
      { value: "4", label: "oxidation stages" },
      { value: "3", label: "commands: follow, sit, and protect" },
      { value: "1", label: "axe swing to scrape off the rust" },
    ],
    faq: [
      { q: "How do you make a copper golem?", a: "Build one from copper blocks and a lightning rod. It bonds with you as soon as it's built." },
      { q: "How do you make an oxidized copper golem shiny again?", a: "Use an axe on it. Each use scrapes off one stage of oxidation, just like a copper block." },
      { q: "What can the copper golem do?", a: "It follows you, sits when told, and fights the mobs that come after you." },
    ],
    sections: [
      {
        id: "oxidation",
        num: "01 · Oxidation",
        title: "From shiny to green, one stage at a time",
        body: ["Like copper blocks, the golem weathers over time. Each stage has its own texture, so you can tell how long a golem has been around."],
        blocks: [
          {
            type: "renders",
            light: true,
            items: [
              { img: img("golem/stage-1.webp"), name: "Copper" },
              { img: img("golem/stage-2.webp"), name: "Exposed" },
              { img: img("golem/stage-3.webp"), name: "Weathered" },
              { img: img("golem/stage-4.webp"), name: "Oxidized" },
            ],
          },
        ],
      },
      {
        id: "deoxidation",
        num: "02 · Axe deoxidation",
        title: "An axe turns back the clock",
        body: ["Liked your golem better shiny? Use an axe on it to scrape off one stage of oxidation, exactly like a copper block."],
        blocks: [
          {
            type: "figure",
            narrow: true,
            img: img("golem/before-after.webp"),
            alt: "Before and after: a copper block becomes a copper golem",
            caption: "**Build one** from copper blocks and a lightning rod.",
          },
          {
            type: "features",
            items: [
              { title: "Tame", text: "Build a golem and it bonds with you." },
              { title: "Sit", text: "Tell it to stay and it waits where you left it." },
              { title: "Protect", text: "It fights the mobs that come after you." },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "gilded-netherite",
    name: "Gilded Netherite",
    eyebrow: "Beyond Netherite · Stun Maces",
    blurb: "A tier above netherite, maces that stun, and a real reason to mine Gilded Blackstone.",
    cover: img("gilded/cover.webp"),
    coverAlt: "Gilded Netherite key art: gold-flecked armor, tools, and maces",
    banner: img("gilded/cover.webp"),
    bannerAlt: "Gilded Netherite armor and tools",
    bannerFocus: "50% 50%",
    theme: {
      light: { accent: "#a16207", soft: "#fef6d8", ink: "#6b3f05", tile: "#fef6d8", deep: "#1f1806" },
      dark: { accent: "#facc15", soft: "#2a2206", ink: "#fef08a", tile: "#1f1a07", eyebrow: "#fde047" },
    },
    seo: {
      title: "Gilded Netherite Armor & Maces Addon for Minecraft Bedrock",
      description: "Free Minecraft Bedrock addon that adds a tier above netherite: gilded armor and tools made from Gilded Blackstone, plus maces that stun.",
    },
    title: "Gilded Netherite: the tier after netherite",
    lede: "Melt down Gilded Blackstone, fuse it with netherite, and upgrade your gear one more time. The new maces stun mobs and players, so the strongest gear also plays differently.",
    video: { id: "LmliC-8jt-U", date: "2021-07-01T15:55:38-07:00", title: "New GILDED NETHERITE TOOLS in Minecraft Bedrock!!!", poster: img("videos/gilded-netherite.webp") },
    links: { mcpedl: DL + "gilded-netherite-equipment-armor-tools-addon/" },
    stats: [
      { value: "+1", label: "tier above netherite" },
      { value: "3", label: "maces: diamond, netherite, gilded" },
      { value: "2", label: "ways to craft the gilded ingot" },
    ],
    faq: [
      { q: "How do you make gilded netherite?", a: "Smelt Gilded Blackstone into Melted Gilded Blackstone, combine it with netherite, and upgrade your gear at a smithing table." },
      { q: "Is gilded netherite better than netherite?", a: "Yes. It's one tier above, and every piece beats its netherite version." },
      { q: "What do the maces do?", a: "They stun mobs and players. The diamond mace has the shortest stun and the gilded mace the longest." },
    ],
    sections: [
      {
        id: "gear",
        num: "01 · The gear",
        title: "Gold-flecked and stronger than netherite",
        body: ["Every piece beats its netherite version, and it keeps the gold glint so everyone knows you made it."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("gilded/helmet.webp"), name: "Helmet" },
              { img: img("gilded/chestplate.webp"), name: "Chestplate" },
              { img: img("gilded/leggings.webp"), name: "Leggings" },
              { img: img("gilded/boots.webp"), name: "Boots" },
              { img: img("gilded/sword.webp"), name: "Sword" },
              { img: img("gilded/pickaxe.webp"), name: "Pickaxe" },
              { img: img("gilded/axe.webp"), name: "Axe" },
            ],
          },
          {
            type: "renders",
            items: [
              { img: img("gilded/render-1.webp"), name: "Full set" },
              { img: img("gilded/render-2.webp"), name: "With mace" },
              { img: img("gilded/render-3.webp"), name: "Battle ready" },
            ],
          },
        ],
      },
      {
        id: "maces",
        num: "02 · Maces",
        title: "Hit hard enough to stun",
        body: ["Maces trade sword speed for a stun that briefly freezes mobs and players. Start with diamond and work up to gilded."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("gilded/diamond-mace.webp"), name: "Diamond Mace", note: "Short stun" },
              { img: img("gilded/netherite-mace.webp"), name: "Netherite Mace", note: "Longer stun" },
              { img: img("gilded/mace.webp"), name: "Gilded Mace", note: "Longest stun" },
            ],
          },
        ],
      },
      {
        id: "crafting",
        num: "03 · Crafting",
        title: "Gilded Blackstone, finally useful",
        body: ["Smelt Gilded Blackstone into **Melted Gilded Blackstone**, combine it with netherite, and upgrade at a smithing table."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("gilded/melted.webp"), name: "Melted Blackstone", note: "Smelted" },
              { img: img("gilded/ingot.webp"), name: "Gilded Ingot", note: "Upgrade material" },
            ],
          },
          {
            type: "pair",
            figures: [
              { img: img("gilded/craft.webp"), pixel: true, alt: "Crafting steps for the gilded netherite ingot and smithing upgrade", caption: "**Two ways to craft.** Build from scratch or upgrade netherite." },
              { img: img("gilded/graph.webp"), alt: "Chart comparing protection of gilded netherite and netherite as damage per hit increases", caption: "**Tuned for big hits.** Protection compared with netherite." },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "glowing-obsidian",
    name: "Glowing Obsidian",
    eyebrow: "Obsidian Tier · Battleaxe",
    blurb: "Obsidian gear that glows, a heavy battleaxe, and a new use for redstone and crying obsidian.",
    cover: img("glowing/cover.webp"),
    coverAlt: "Glowing Obsidian Armor and Tools key art: a fighter in purple armor before a portal",
    banner: img("glowing/banner.webp"),
    bannerAlt: "A blackstone fortress glowing under a red Nether sky",
    bannerFocus: "50% 60%",
    theme: {
      light: { accent: "#a21caf", soft: "#fbe8fd", ink: "#6b0f73", tile: "#fbe8fd", deep: "#230a26" },
      dark: { accent: "#e879f9", soft: "#2e0a33", ink: "#fae8ff", tile: "#240828", eyebrow: "#f0a2fb" },
    },
    seo: {
      title: "Glowing Obsidian Armor & Tools Addon for Minecraft Bedrock",
      description: "Free obsidian armor addon for Minecraft Bedrock: a glowing armor set, tools, and a shield-breaking battleaxe made from crying obsidian and redstone.",
    },
    title: "Glowing Obsidian: a dark tier that lights up",
    lede: "Obsidian is the toughest block you can mine, so why not wear it? Glowing Obsidian turns crying obsidian and redstone into a glowing armor set, tools, and a battleaxe that hits like a truck.",
    video: { id: "DD32g7lVY_s", date: "2022-01-19T19:07:20-08:00", title: "Glowing Obsidian Armor & Weapons: A New Creation", poster: img("videos/glowing-obsidian.webp") },
    links: { mcpedl: DL + "glowing-obsidian-armor-and-tools/" },
    stats: [
      { value: "1", label: "new shard to craft everything" },
      { value: "8", label: "pieces of gear" },
      { value: "3", label: "vanilla blocks put to use: obsidian, crying obsidian, redstone" },
    ],
    faq: [
      { q: "How do you craft Glowing Obsidian armor?", a: "Combine obsidian, crying obsidian, and redstone into a Glowing Obsidian Shard, then craft the set like any other armor." },
      { q: "What is the battleaxe good for?", a: "One big hit at a time. It swings slowly, and a well-timed hit breaks through shields." },
    ],
    sections: [
      {
        id: "gear",
        num: "01 · The gear",
        title: "Armor with its own light",
        body: ["Combine obsidian, crying obsidian, and redstone into a **Glowing Obsidian Shard**, then craft the set like any other."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("glowing/shard.webp"), name: "Obsidian Shard", note: "Crafting base" },
              { img: img("glowing/helmet.webp"), name: "Helmet" },
              { img: img("glowing/chestplate.webp"), name: "Chestplate" },
              { img: img("glowing/leggings.webp"), name: "Leggings" },
              { img: img("glowing/boots.webp"), name: "Boots" },
              { img: img("glowing/sword.webp"), name: "Sword" },
              { img: img("glowing/pickaxe.webp"), name: "Pickaxe" },
              { img: img("glowing/axe.webp"), name: "Axe" },
            ],
          },
        ],
      },
      {
        id: "battleaxe",
        num: "02 · Battleaxe",
        title: "Slow swing, massive hit",
        body: ["The battleaxe is built for one big blow at a time. Time it well and it breaks through shields."],
        blocks: [
          {
            type: "items",
            items: [{ img: img("glowing/battleaxe.webp"), name: "Glowing Battleaxe", note: "Heavy two-hander" }],
          },
          {
            type: "renders",
            items: [
              { img: img("glowing/render-1.webp"), name: "Front" },
              { img: img("glowing/render-2.webp"), name: "Side" },
              { img: img("glowing/render-3.webp"), name: "Back" },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "phantom-equipment",
    name: "Phantom Equipment",
    eyebrow: "Invisibility Armor · Whip",
    blurb: "Armor that turns you invisible, phantom tools, and a whip with real reach.",
    cover: img("phantom/cover.webp"),
    coverAlt: "Phantom Equipment key art: a pale armored figure cracking a whip in the snow",
    banner: img("phantom/cover.webp"),
    bannerAlt: "A player in pale Phantom armor swinging a whip",
    bannerFocus: "50% 55%",
    theme: {
      light: { accent: "#475569", soft: "#eef1f5", ink: "#1e293b", tile: "#eef1f5", deep: "#151a22" },
      dark: { accent: "#cbd5e1", soft: "#1c222b", ink: "#f1f5f9", tile: "#171c24", eyebrow: "#dbe3ee" },
    },
    seo: {
      title: "Phantom Armor & Whip Addon for Minecraft Bedrock",
      description: "Free Minecraft Bedrock addon: Phantom armor that turns you fully invisible, armor included, plus phantom tools and a whip with extra reach.",
    },
    title: "Phantom Equipment: the armor you can't see",
    lede: "Phantom membranes finally do something cool. Wear the full set and you go invisible, armor and all, then reach out and hit with the Phantom Whip.",
    video: { id: "NYxKpp7ONMQ", date: "2022-08-04T05:55:25-07:00", title: "New PHANTOM Armor & Tools Addon!!", poster: img("videos/phantom-equipment.webp") },
    links: { mcpedl: DL + "phantom-armor-tools-and-whip-addon/" },
    stats: [
      { value: "0%", label: "visible with the full set on" },
      { value: "3", label: "ways to repair it" },
      { value: "1", label: "whip with extra reach" },
    ],
    faq: [
      { q: "Does Phantom armor make you invisible?", a: "Yes. Wear the full set and you go invisible. Unlike with a potion, your armor disappears too." },
      { q: "How do you craft Phantom armor?", a: "Weave phantom membranes into Phantom Cloth, then craft the gear from the cloth." },
      { q: "How do you repair Phantom armor?", a: "With phantom membranes, Phantom Cloth, or bones." },
    ],
    sections: [
      {
        id: "invisible",
        num: "01 · Invisibility",
        title: "Put it on and disappear",
        body: ["Unlike a potion, your armor disappears too. Sneak past mobs, ambush friends, or just build in peace."],
        blocks: [
          {
            type: "pair",
            figures: [
              { img: img("phantom/render.webp"), alt: "Pale Phantom armor set on a player", caption: "**The set** before it fades away." },
              { img: img("phantom/set-render.webp"), pixel: true, alt: "Player in Phantom armor holding the whip and sword", caption: "**Whip and sword** ready to go." },
            ],
          },
        ],
      },
      {
        id: "crafting",
        num: "02 · Crafting & repair",
        title: "Membrane cloth, bone handles",
        body: ["Weave phantom membranes into **Phantom Cloth**, then craft. Repair it with membranes, cloth, or bones."],
        blocks: [
          {
            type: "pair",
            figures: [
              { img: img("phantom/cloth-recipe.webp"), pixel: true, alt: "Crafting recipe for Phantom Cloth", caption: "**Phantom Cloth** from membranes." },
              { img: img("phantom/whip-recipe.webp"), pixel: true, alt: "Crafting recipe for the Phantom Whip", caption: "**Phantom Whip** from cloth and a stick." },
            ],
          },
          {
            type: "features",
            items: [
              { title: "Membrane", text: "Patch it straight from a phantom drop." },
              { title: "Phantom Cloth", text: "The woven version for bigger repairs." },
              { title: "Bone", text: "A cheap fix when you're out of membranes." },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "amethyst-equipment",
    name: "Amethyst Equipment",
    eyebrow: "Amethyst Tier · Spear",
    blurb: "Shimmering amethyst armor and tools, plus a long-reach spear.",
    cover: img("amethyst/cover.webp"),
    coverAlt: "Amethyst Equipment key art: a fighter in purple armor among cherry trees",
    banner: img("amethyst/cover.webp"),
    bannerAlt: "Amethyst armor and tools in a cherry grove",
    bannerFocus: "50% 50%",
    theme: {
      light: { accent: "#7e22ce", soft: "#f3e8ff", ink: "#4c1d95", tile: "#f3e8ff", deep: "#1e0d33" },
      dark: { accent: "#c084fc", soft: "#2a1145", ink: "#f3e8ff", tile: "#200c38", eyebrow: "#d4a5ff" },
    },
    seo: {
      title: "Amethyst Armor, Tools & Spear Addon for Minecraft Bedrock",
      description: "Free amethyst addon for Minecraft Bedrock: a full armor set, tools, and a long-reach spear, all crafted from plain amethyst shards.",
    },
    title: "Amethyst Equipment: a use for every shard",
    lede: "Amethyst geodes are beautiful and mostly useless. This add-on turns the shards into a full armor set, tools, and a spear that keeps enemies at arm's length.",
    video: { id: "kQg40uFl1EM", date: "2021-06-21T10:58:08-07:00", title: "AMETHYST TOOLS ADDON in Minecraft Bedrock!!", poster: img("videos/amethyst-equipment.webp") },
    links: { mcpedl: DL + "1-17-amethyst-equipment-armor-tools/" },
    stats: [
      { value: "9", label: "new items" },
      { value: "1", label: "spear that out-reaches every sword" },
      { value: "0", label: "vanilla files replaced" },
    ],
    faq: [
      { q: "How do you craft amethyst armor?", a: "From plain amethyst shards. A single geode can give you enough for a full kit." },
      { q: "What does the amethyst spear do?", a: "It hits from further away than any sword, so you can reach mobs before they reach you." },
    ],
    sections: [
      {
        id: "gear",
        num: "01 · The gear",
        title: "Crafted from geode shards",
        body: ["Everything is crafted from plain amethyst shards, so a single geode can kit you out."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("amethyst/helmet.webp"), name: "Helmet" },
              { img: img("amethyst/chestplate.webp"), name: "Chestplate" },
              { img: img("amethyst/leggings.webp"), name: "Leggings" },
              { img: img("amethyst/boots.webp"), name: "Boots" },
              { img: img("amethyst/sword.webp"), name: "Sword" },
              { img: img("amethyst/pickaxe.webp"), name: "Pickaxe" },
              { img: img("amethyst/axe.webp"), name: "Axe" },
              { img: img("amethyst/shovel.webp"), name: "Shovel" },
            ],
          },
        ],
      },
      {
        id: "spear",
        num: "02 · Spear",
        title: "Reach out and touch someone",
        body: ["The spear hits from further away than any sword, so you can poke mobs before they reach you."],
        blocks: [
          {
            type: "renders",
            items: [
              { img: img("amethyst/spear-3d.webp"), name: "Spear" },
              { img: img("amethyst/render-1.webp"), name: "Full set" },
              { img: img("amethyst/render-2.webp"), name: "In hand" },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "emerald-equipment",
    name: "Emerald Equipment",
    eyebrow: "Emerald Tier · Dagger",
    blurb: "The most requested set: emerald armor, tools, and a fast dagger.",
    cover: img("emerald/cover.webp"),
    coverAlt: "Emerald Equipment key art: glowing green armor and tools in the snow",
    banner: img("emerald/cover.webp"),
    bannerAlt: "Emerald armor and tools",
    bannerFocus: "50% 50%",
    theme: {
      light: { accent: "#047857", soft: "#e3f8ef", ink: "#064e3b", tile: "#e3f8ef", deep: "#07261a" },
      dark: { accent: "#34d399", soft: "#092a1d", ink: "#d1fae5", tile: "#07261a", eyebrow: "#5eeab0" },
    },
    seo: {
      title: "Emerald Armor, Tools & Dagger Addon for Minecraft Bedrock",
      description: "Free emerald addon for Minecraft Bedrock: emerald armor and tools balanced between iron and diamond, plus a fast dagger. No cheap speed buffs.",
    },
    title: "Emerald Equipment: finally, a reason to trade",
    lede: "Requested by almost everyone. Emerald armor and tools sit between iron and diamond, and the dagger trades reach for speed, without the cheap speed buff other emerald add-ons hand out.",
    video: { id: "uSeUex9fLWA", date: "2021-07-21T07:06:42-07:00", title: "EMERALD TOOLS in Minecraft Bedrock!!", poster: img("videos/emerald-equipment.webp") },
    links: { mcpedl: DL + "emerald-tools-armor-tools-addon-1/" },
    stats: [
      { value: "#1", label: "most requested set" },
      { value: "9", label: "new items" },
      { value: "0", label: "free speed buffs" },
    ],
    faq: [
      { q: "How strong is emerald armor?", a: "Emerald armor and tools sit between iron and diamond." },
      { q: "What does the emerald dagger do?", a: "It trades reach for speed: shorter range than a sword, with faster strikes." },
    ],
    sections: [
      {
        id: "gear",
        num: "01 · The gear",
        title: "Bright green, from helmet to hoe",
        body: ["Villagers pay you in emeralds. Now you can wear them."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("emerald/helmet.webp"), name: "Helmet" },
              { img: img("emerald/chestplate.webp"), name: "Chestplate" },
              { img: img("emerald/leggings.webp"), name: "Leggings" },
              { img: img("emerald/boots.webp"), name: "Boots" },
              { img: img("emerald/sword.webp"), name: "Sword" },
              { img: img("emerald/pickaxe.webp"), name: "Pickaxe" },
              { img: img("emerald/axe.webp"), name: "Axe" },
              { img: img("emerald/shovel.webp"), name: "Shovel" },
              { img: img("emerald/dagger.webp"), name: "Dagger", note: "Quick strikes" },
            ],
          },
          {
            type: "renders",
            items: [
              { img: img("emerald/render-1.webp"), name: "Front" },
              { img: img("emerald/render-2.webp"), name: "Side" },
              { img: img("emerald/render-3.webp"), name: "Back" },
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "copper-equipment",
    name: "Copper Equipment",
    eyebrow: "Copper Tier · Hammers · Oxidation",
    blurb: "Copper armor and tools that slowly oxidize, plus a hammer. Wax them to keep the shine.",
    cover: img("copper/cover.webp"),
    coverAlt: "Copper Equipment key art: copper tools on the walls of a workshop",
    banner: img("copper/banner.webp"),
    bannerAlt: "Sunrise over a forested mountain",
    bannerFocus: "50% 60%",
    theme: {
      light: { accent: "#c2410c", soft: "#fdeee4", ink: "#7c2d12", tile: "#fdeee4", deep: "#2a1308" },
      dark: { accent: "#fb923c", soft: "#2b1408", ink: "#ffedd5", tile: "#261107", eyebrow: "#ffab70" },
    },
    seo: {
      title: "Copper Armor, Tools & Hammer Addon for Minecraft Bedrock",
      description: "Free copper addon for Minecraft Bedrock: copper armor, tools, and a hammer that oxidize as you use them, unless you wax them with honeycomb.",
    },
    title: "Copper Equipment: gear that weathers with you",
    lede: "The first tier you can craft, and the only one that changes over time. Copper gear oxidizes as you use it, from orange to teal, unless you wax it with honeycomb.",
    video: { id: "Rt5uDu_pkXI", date: "2021-10-13T07:08:23-07:00", title: "Minecraft Bedrock Copper Armor and Tools Oxidation!", poster: img("videos/copper-equipment.webp") },
    links: { mcpedl: DL + "copper-equipments-armor-tools-addon/" },
    stats: [
      { value: "4", label: "oxidation stages" },
      { value: "10", label: "new items" },
      { value: "1", label: "honeycomb to keep it shiny" },
    ],
    faq: [
      { q: "How do you stop copper tools and armor from oxidizing?", a: "Rub them with honeycomb. The wax locks in the look they have at that moment." },
      { q: "How strong is copper gear?", a: "It's an early tier between stone and iron, made from smelted raw copper." },
    ],
    sections: [
      {
        id: "gear",
        num: "01 · The gear",
        title: "An early tier between stone and iron",
        body: ["Smelt raw copper into ingots, and you've got a full kit before you find your first iron."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("copper/raw.webp"), name: "Raw Copper" },
              { img: img("copper/ingot.webp"), name: "Copper Ingot" },
              { img: img("copper/helmet.webp"), name: "Helmet" },
              { img: img("copper/chestplate.webp"), name: "Chestplate" },
              { img: img("copper/leggings.webp"), name: "Leggings" },
              { img: img("copper/boots.webp"), name: "Boots" },
              { img: img("copper/sword.webp"), name: "Sword" },
              { img: img("copper/pickaxe.webp"), name: "Pickaxe" },
              { img: img("copper/axe.webp"), name: "Axe" },
              { img: img("copper/hammer.webp"), name: "Hammer", note: "Signature weapon" },
            ],
          },
        ],
      },
      {
        id: "oxidation",
        num: "02 · Oxidation",
        title: "Orange today, teal tomorrow",
        body: ["Your copper gear weathers as you use it, just like copper blocks. Rub it with **honeycomb** to wax it and lock in the look you like."],
        blocks: [
          {
            type: "items",
            items: [
              { img: img("copper/sword.webp"), name: "Copper", note: "Fresh" },
              { img: img("copper/sword-exposed.webp"), name: "Exposed", note: "Stage 2" },
              { img: img("copper/sword-weathered.webp"), name: "Weathered", note: "Stage 3" },
              { img: img("copper/sword-oxidized.webp"), name: "Oxidized", note: "Stage 4" },
            ],
          },
          {
            type: "renders",
            items: [
              { img: img("copper/render-exposed.webp"), name: "Exposed" },
              { img: img("copper/render-weathered.webp"), name: "Weathered" },
              { img: img("copper/render-oxidized.webp"), name: "Oxidized" },
            ],
          },
        ],
      },
    ],
  },
];

export const addonBySlug = Object.fromEntries(addons.map((a) => [a.slug, a]));

// Featured on the Grid's bento; the rest are listed as the equipment collection.
export const FEATURED = ["minecraft-fortify", "simple-arsenal", "warden-equipment", "armor-trims", "copper-golem"];
export const featured = FEATURED.map((slug) => addonBySlug[slug]);
export const collection = addons.filter((a) => !FEATURED.includes(a.slug));
