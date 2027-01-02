import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { createServer, defineConfig } from "vite";
import { zipFolder } from "./tools/press-zip.js";

// Writes every page as finished HTML: its text, title, link preview, and search data are in the file
// itself, so search engines and link previews don't have to run the app to see them. The app then
// takes over the same HTML in the browser (src/main.jsx).
//
// The home page is index.html and each add-on is addons/<slug>.html, which GitHub Pages serves at
// /addons/<slug>. 404.html stays empty and lets the app show its not-found page for unknown addresses.
// Also writes sitemap.xml and robots.txt. The site's address is `site.url` in src/data/site.js.
const prerender = {
  name: "prerender",
  apply: "build",
  async closeBundle() {
    const dist = resolve(import.meta.dirname, "dist");
    const write = (file, text) => writeFileSync(resolve(dist, file), text);
    const vite = await createServer({
      configFile: false, logLevel: "error", appType: "custom", server: { middlewareMode: true }, esbuild: { jsx: "automatic" },
    });
    try {
      const { render, addons, site } = await vite.ssrLoadModule("/src/entry-server.jsx");
      // The styles go inside each page, so the first paint doesn't wait for a second download. The app's
      // script gets low priority: the page reads and links fine without it, so pictures go first.
      const template = readFileSync(resolve(dist, "index.html"), "utf8")
        .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => `<style>${readFileSync(resolve(dist, `.${href}`), "utf8").trim()}</style>`)
        .replace('<script type="module"', '<script type="module" fetchpriority="low"');
      if (/rel="stylesheet"/.test(template) || !/fetchpriority="low"/.test(template)) throw new Error("Couldn't inline the styles or find the script");
      const fill = (html, mark, text) => {
        if (!html.includes(mark)) throw new Error(`index.html is missing ${mark}`);
        return html.replace(mark, () => text);
      };
      const page = async (path, file) => {
        const { head, body } = await render(path);
        write(file, fill(fill(template, "<!--page-head-->", head), "<!--page-body-->", body));
      };

      write("404.html", fill(fill(template, "<!--page-head-->", ""), "<!--page-body-->", ""));
      await page("/", "index.html");
      mkdirSync(resolve(dist, "addons"), { recursive: true });
      for (const { slug, shortcut } of addons) {
        await page(`/addons/${slug}`, `addons/${slug}.html`);
        // A short address gets the same page; the app then shows the real address (src/main.jsx)
        if (shortcut) await page(`/addons/${slug}`, `${shortcut}.html`);
      }

      // For creators only: left out of the sitemap
      mkdirSync(resolve(dist, "press"), { recursive: true });
      await page("/press/simple-arsenal", "press/simple-arsenal.html");
      const kit = resolve(dist, "press/simple-arsenal");
      zipFolder(kit, resolve(kit, "simple-arsenal-press-kit.zip"), "Simple Arsenal press kit");

      const urls = ["/", ...addons.map((a) => `/addons/${a.slug}`)].map((path) => `  <url><loc>${site.url}${path}</loc></url>`);
      write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
      write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
    } finally {
      await vite.close();
    }
  },
};

export default defineConfig({ plugins: [react(), prerender] });
