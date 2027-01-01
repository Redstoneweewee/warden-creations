// Site-wide copy and links: the address, the Grid's search result, hero, About, contact cards, and key moments.
const img = (path) => `${import.meta.env.BASE_URL}img/${path}`;

export const site = {
  name: "Warden Creations",
  alternateNames: ["Warden Mods", "wardenmods.com"],
  url: "https://wardenmods.com", // no slash at the end; canonical links, previews, and the sitemap use it
  analyticsId: "G-FKDLQ00PVZ", // Google Analytics (lib/analytics.js); public by design. Remove it to turn analytics off
  logo: img("brand/logo.webp"),
  youtube: "https://www.youtube.com/@warden-creations",
  curseforge: "https://www.curseforge.com/members/warden_creations/projects",
  mcpedl: "https://mcpedl.com/user/warden-creations/",
  github: "https://github.com/Redstoneweewee",
  portfolio: "https://redstoneweewee.github.io/",
};

// The background music (lib/music.js), credited in the footer.
// Off until Chillhop licenses the track for this site. To turn it on: set `enabled` to true and
// remove public/audio/ from .gitignore so the MP3 ships with the site.
export const music = {
  enabled: false,
  title: "Runaway",
  artists: "Sarcastic Sounds, Beowülf, Mishaal Tamer",
  label: "Chillhop Music",
  href: "https://chll.to/056eb26f",
};

// What search results and link previews show for the Grid
export const seo = {
  title: "Free Minecraft Bedrock Addons & Mods | Warden Creations",
  description: "Free Minecraft Bedrock addons by Warden Creations: 3D guns, ten armor sets, Warden gear, copper golems, and more. 11 addons with 3.8M+ downloads.",
  image: img("og/home.jpg"),
  imageAlt: "Minecraft Fortify title over four armored fighters in themed arenas",
};

export const headline = "Download the best free Minecraft Bedrock addons here!";

export const lede =
  "I make Minecraft Bedrock add-ons: 3D guns with headshots, ten armor sets with their own abilities, and a staff that borrows the Warden's sonic boom. I've released 11 so far, with 3.8M+ downloads, and I shape every update around what players ask me for.";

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
    img: img("arsenal/burst.webp"),
    alt: "An AK-47 firing at a group of husks, with a muzzle flash and a flying casing",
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
