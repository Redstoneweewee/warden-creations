# Warden Creations · Minecraft Bedrock Add-ons

The Warden Creations add-on site: a Grid of every add-on and a page for each one. It's built from the grid view of my portfolio ([Redstoneweewee.github.io](https://redstoneweewee.github.io/work.html)) with the same styles, layout, and page slides, ported to React.

- **Stack:** React 19, React Router 7, Vite 6. Plain CSS, no UI framework.
- **Direct links:** the build writes a real `addons/<slug>.html` for every add-on (see `vite.config.js`), so links straight to an add-on page return 200 on GitHub Pages and preview with that add-on's name, blurb, and banner.
- **Content:** `src/data/addons.js` (every add-on, its page sections, colors, and download links) and `src/data/site.js` (the Grid's hero, About, contacts, and key moments). Adding an add-on is one entry in `addons.js`.
- **Downloads:** each add-on's `downloads: { res, bhv }` fills the download bar under its title, which stays on screen: it waits at the bottom of the screen until you reach it, then pins under the header as you scroll. An add-on without them links to its MCPEDL or CurseForge page instead.
- **Videos:** each add-on's `video: { id, title, poster }` is its YouTube video, played right on its page. Nothing loads from YouTube until you press play. Armor Trims has no video yet, so its page shows `cover` instead.
- **Music (off for now):** waiting on a license for the track, so `music.enabled` in `src/data/site.js` is false and the MP3 is gitignored. When on, `lib/music.js` loops `public/audio/runaway.mp3` from the first click, tap, or key press (browsers block sound before that). It's turned down 15 dB, then scaled by the header's volume slider (50% to start, remembered between visits; the slider is curved, so 50% plays at 7% of that level). It pauses for videos and while the tab is hidden.
- **Images:** WebP in `public/img/<add-on>/`, made by `tools/build_images.py` from the original asset folders. That script is local only (gitignored) because it points at folders on my machine.

## Structure

```
src/
  main.jsx              router setup
  App.jsx               layout: header, page, footer, scroll restoration
  pages/                Home (the Grid), AddonPage, NotFound
  components/           tiles, cards, banners, header/footer, volume control, download bar, video, section blocks
  hooks/useBannerFade   fades the add-on banner as you scroll
  lib/slides.js         page-slide direction
  lib/music.js          looping background music and its volume
  data/                 all site content
  styles/               tokens, base, grid, add-on pages, transitions
public/                 images, icons, favicon
tools/check_layout.py   responsive check: screenshots every page on phone, tablet, and desktop
```

## Page slides

Same motion as the portfolio. The pages form one row: the Grid, then the add-ons in order, looping. Moving right along the row slides the new page in from the right; moving left, from the left. React Router's `viewTransition` runs the View Transitions API, and `lib/slides.js` sets the direction before each change, including the browser's back and forward buttons. The header holds still while the page slides. Browsers without View Transitions, and visitors who prefer reduced motion, get instant page changes.

## Run locally

```
npm install
npm run dev        # http://localhost:5173/warden-creations/
npm run build      # production build in dist/
npm run preview    # serve the build at http://localhost:4173/warden-creations/
npm run lint
```

Needs Node 20.11 or newer.

Responsive check (with `npm run preview` running; uses the installed Chrome):

```
python tools/check_layout.py shots
```

## Publish (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup: in the repo's Settings → Pages, set Source to **GitHub Actions**.

The site is served from `/warden-creations/`, set by `base` in `vite.config.js`. Change it if the repo is renamed, or to `/` for a custom domain. GitHub Pages has no fallback for app routes, so the build writes a real page for each add-on, plus `404.html` for unknown addresses.

## Credit

Layout and visual language come from my portfolio, which was inspired by [Studio Nikita](https://www.studio-nikita.com/) by Nikita Rochiramani. Not an official Minecraft product; not approved by or associated with Mojang or Microsoft.
