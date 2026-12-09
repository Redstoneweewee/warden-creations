import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages serves this repo from /warden-creations/. Change `base` if the repo is renamed
// or moved to a custom domain (then it's "/").
const base = "/warden-creations/";

// GitHub Pages has no SPA fallback: it serves 404.html for unknown paths, so a copy of index.html
// there lets deep links like /addons/simple-arsenal load the app, which then routes normally.
const spaFallback = {
  name: "spa-404-fallback",
  apply: "build",
  closeBundle() {
    const dist = resolve(import.meta.dirname, "dist");
    copyFileSync(resolve(dist, "index.html"), resolve(dist, "404.html"));
  },
};

export default defineConfig({
  base,
  plugins: [react(), spaFallback],
});
