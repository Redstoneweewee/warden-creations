// Site-wide copy and links: the Grid's hero, About, contact cards, and key moments.
const img = (path) => `${import.meta.env.BASE_URL}img/${path}`;

export const site = {
  name: "Warden Creations",
  logo: img("brand/logo.webp"),
  youtube: "https://www.youtube.com/@warden-creations",
  curseforge: "https://www.curseforge.com/members/warden_creations/projects",
  mcpedl: "https://mcpedl.com/user/warden-creations/",
  github: "https://github.com/Redstoneweewee",
  portfolio: "https://redstoneweewee.github.io/",
};

// Two lines on desktop; phones let the words flow (styles/grid.css)
export const heroLines = ["Add-ons that feel like", "they shipped with the game."];

export const lede =
  "Warden Creations makes Minecraft Bedrock add-ons: 3D guns with headshots, ten armor sets with their own abilities, and a staff that borrows the Warden's sonic boom. 11 releases, 3.8M+ downloads, and every update shaped by what players asked for.";

export const numbers = [
  { value: "3.8M+", label: "downloads across CurseForge and MCPEDL" },
  { value: "11", label: "add-ons released since 2021" },
  { value: "64.7K", label: "YouTube subscribers" },
  { value: "6,000+", label: "players in the Discord community" },
];

export const madeWith = [
  { icon: "blockbench", name: "Blockbench" },
  { icon: "javascript", name: "JavaScript" },
  { icon: "json", name: "JSON" },
  { icon: "visualstudiocode", name: "VS Code" },
  { icon: "canva", name: "Canva" },
  { icon: "davinciresolve", name: "DaVinci Resolve" },
  { icon: "obsstudio", name: "OBS Studio" },
];

export const contacts = [
  { key: "youtube", icon: "youtube", title: "YouTube", detail: "@warden-creations · 64.7K subscribers", href: site.youtube, wide: true },
  { key: "curseforge", icon: "anvil", title: "CurseForge", detail: "warden_creations", href: site.curseforge },
  { key: "mcpedl", icon: "cube", title: "MCPEDL", detail: "Legendary Creator", href: site.mcpedl },
  { key: "github", icon: "github", title: "GitHub", detail: "@Redstoneweewee", href: site.github, wide: true },
];

// Banners under "Key moments": each links into a section of an add-on page.
export const moments = [
  {
    slug: "simple-arsenal",
    section: "feel",
    eyebrow: "Simple Arsenal · Game feel",
    title: "1200 RPM, with recoil you can feel",
    text: "Headshots, spread, tactical reloads, and shell ejection: the details that made it my most downloaded add-on.",
    img: img("arsenal/devlog.webp"),
    alt: "Simple Arsenal dev log thumbnail: a player firing a pistol at a zombie",
  },
  {
    slug: "minecraft-fortify",
    section: "tooltips",
    eyebrow: "Minecraft Fortify · In-game UX",
    title: "Every stat, right in the tooltip",
    text: "Custom pixel-art icons in item tooltips, so players never need a wiki to understand a weapon.",
    img: img("fortify/tooltip.webp"),
    alt: "Nexus Bow tooltip with stat icons",
    fit: "contain", // a tooltip: show all of it
  },
  {
    slug: "warden-equipment",
    section: "staff",
    eyebrow: "Warden Equipment · Abilities",
    title: "The Warden's sonic boom, in your hand",
    text: "The Echo Staff blasts through walls for 10 magic damage and steals XP from whatever it hits.",
    img: img("warden/staff-frame.webp"),
    alt: "The Echo Staff in an item frame",
  },
  {
    slug: "armor-trims",
    section: "patterns",
    eyebrow: "Armor Trims · Exploration",
    title: "1000 armor looks, hidden in structures",
    text: "Five trim patterns, each found in a different structure, turn exploring into a fashion hunt.",
    img: img("trims/bastion.webp"),
    alt: "A lava-lit bastion interior",
  },
  {
    slug: "copper-golem",
    section: "deoxidation",
    eyebrow: "Copper Golem · Mechanics",
    title: "An axe turns back the clock",
    text: "Golems oxidize over time like copper blocks. Scrape them with an axe to bring the shine back.",
    img: img("golem/scene.webp"),
    alt: "A copper golem standing in a grassy field",
  },
];
