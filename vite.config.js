import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { createServer, defineConfig } from "vite";

// GitHub Pages serves this repo from /warden-creations/. Change `base` (and `origin` for a custom
// domain) if the repo is renamed or moved; on a custom domain `base` is "/".
const base = "/warden-creations/";
const origin = "https://redstoneweewee.github.io";

const escape = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Fills a page's title and link-preview tags (description, og:*, twitter:*). Images and URLs are
// made absolute, since link previews (Discord, X, iMessage) ignore relative ones.
function withMeta(html, { title, description, image, path }) {
  const set = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
    html = html.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`);
  };
  set(/(<title>)[^<]*(<\/title>)/, title);
  set(/(<meta name="description" content=")[^"]*(")/, description);
  set(/(<meta property="og:title" content=")[^"]*(")/, title);
  set(/(<meta property="og:description" content=")[^"]*(")/, description);
  set(/(<meta property="og:image" content=")[^"]*(")/, origin + image);
  set(/(<meta property="og:url" content=")[^"]*(")/, origin + base + path);
  set(/(<link rel="canonical" href=")[^"]*(")/, origin + base + path);
  return html;
}

// GitHub Pages only serves files that exist. Without this, /addons/simple-arsenal would come back
// as 404.html (the app still loads, but with a 404 status that crawlers and link checkers reject).
// So every add-on gets a real page, addons/<slug>.html (Pages serves it at /addons/<slug>), each
// with that add-on's own title and link preview. 404.html stays as the fallback for unknown paths.
const prerenderRoutes = {
  name: "prerender-routes",
  apply: "build",
  async closeBundle() {
    const dist = resolve(import.meta.dirname, "dist");
    // The add-on data reads import.meta.env, so load it through Vite rather than plain Node
    const vite = await createServer({ configFile: false, base, logLevel: "silent", appType: "custom", server: { middlewareMode: true } });
    try {
      const { addons } = await vite.ssrLoadModule("/src/data/addons.js");
      const template = readFileSync(resolve(dist, "index.html"), "utf8");
      const home = template.match(/<title>([^<]*)<\/title>/)[1];
      const homeImage = template.match(/<meta property="og:image" content="([^"]*)"/)[1];

      const homeHtml = withMeta(template, {
        title: home,
        description: template.match(/<meta name="description" content="([^"]*)"/)[1],
        image: homeImage,
        path: "",
      });
      writeFileSync(resolve(dist, "index.html"), homeHtml);
      writeFileSync(resolve(dist, "404.html"), homeHtml);

      mkdirSync(resolve(dist, "addons"), { recursive: true });
      for (const addon of addons) {
        const html = withMeta(template, {
          title: `${addon.name} · Warden Creations`,
          description: addon.blurb,
          image: addon.banner,
          path: `addons/${addon.slug}`,
        });
        writeFileSync(resolve(dist, "addons", `${addon.slug}.html`), html);
      }
    } finally {
      await vite.close();
    }
  },
};

export default defineConfig({
  base,
  plugins: [react(), prerenderRoutes],
});
