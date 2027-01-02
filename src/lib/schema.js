// schema.org descriptions of each page, read by search engines (rendered by components/Seo.jsx).
// Only facts that are also visible on the page: no made-up ratings or reviews.
import { addons } from "../data/addons";
import { site } from "../data/site";

const absolute = (path) => site.url + path;
const HOME = absolute("/");
const MAKER = { "@id": `${HOME}#creator` };

export const addonPath = (addon) => `/addons/${addon.slug}`;

export const homeSchema = () => [
  // The name Google shows above the site's results
  { "@type": "WebSite", "@id": `${HOME}#website`, url: HOME, name: site.name, alternateName: site.alternateNames, publisher: MAKER },
  {
    "@type": "Organization",
    ...MAKER,
    name: site.name,
    url: HOME,
    logo: absolute(site.logo),
    founder: { "@type": "Person", name: "Leifeng Chen", url: site.portfolio },
    foundingDate: "2021",
    sameAs: [site.youtube, site.curseforge, site.mcpedl, site.github],
  },
  {
    "@type": "ItemList",
    name: "Minecraft Bedrock add-ons",
    itemListElement: addons.map((addon, i) => ({
      "@type": "ListItem", position: i + 1, name: addon.name, url: absolute(addonPath(addon)),
    })),
  },
];

export function addonSchema(addon) {
  const url = absolute(addonPath(addon));
  const maker = { "@type": "Organization", ...MAKER, name: site.name, url: HOME };
  const { video } = addon;
  return [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Add-ons", item: HOME },
        { "@type": "ListItem", position: 2, name: addon.name, item: url },
      ],
    },
    {
      "@type": "CreativeWork",
      "@id": `${url}#addon`,
      url,
      name: addon.name,
      ...(addon.version && { version: addon.version }),
      description: addon.seo.description,
      image: absolute(addon.cover),
      genre: "Minecraft Bedrock add-on",
      isAccessibleForFree: true,
      creator: maker,
      sameAs: Object.values(addon.links),
    },
    video && {
      "@type": "VideoObject",
      name: video.title,
      description: addon.seo.description,
      thumbnailUrl: absolute(video.poster),
      uploadDate: video.date,
      embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
    },
  ].filter(Boolean);
}
