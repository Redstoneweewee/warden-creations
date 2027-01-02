# Warden Creations · Minecraft Bedrock Add-ons

The Warden Creations add-on site, live at [wardenmods.com](https://wardenmods.com): a Grid of every add-on and a page for each one. It's built from the grid view of my portfolio ([Redstoneweewee.github.io](https://redstoneweewee.github.io/work.html)) with the same styles, layout, and page slides, ported to React.

- **Stack:** React 19, React Router 7, Vite 6. Plain CSS, no UI framework.
- **Prerendered:** the build writes every page as finished HTML (`index.html` and `addons/<slug>.html`, see `vite.config.js`), so search engines and link previews get all its text and tags without running JavaScript. React then takes over the same HTML in the browser.
- **SEO:** each page's title, description, canonical link, preview image, and schema.org data come from `components/Seo.jsx` and `lib/schema.js`. The text is `seo` in `data/site.js` (the Grid) and in each add-on. The build also writes `sitemap.xml` and `robots.txt`. Preview images are JPGs in `public/img/og/`, made by `tools/build_og.py`.
- **Analytics:** Google Analytics loads on wardenmods.com only, once the page is done (`lib/analytics.js`). Visitors in Europe get a small question in the corner first (`components/CookieNotice.jsx`), and nothing loads unless they accept. The `google-site-verification` DNS record at Cloudflare keeps Search Console verified.
- **FAQ:** each add-on page ends with its own `faq` plus three shared questions (`components/Faq.jsx`).
- **Content:** `src/data/addons.js` (every add-on, its page sections, colors, and download links) and `src/data/site.js` (the Grid's hero, About, contacts, and key moments). Adding an add-on is one entry in `addons.js` and one line in `tools/build_og.py`.
- **Downloads:** each add-on's `downloads: { res, bhv }` fills the download bar under its title, which stays on screen: it waits at the bottom of the screen until you reach it, then pins under the header as you scroll. An add-on without them links to its MCPEDL or CurseForge page instead.
- **Versions:** an add-on's `version` is the one its download buttons lead to. It shows under the title, and players who come from the QR code in the game (`/guns?v=0.7`) are told whether theirs is older (`components/VersionCheck.jsx`). Only Simple Arsenal has one, and its release publisher raises it by itself (`tools/release_website.py` there), so keep that line as it is.
- **Videos:** each add-on's `video: { id, title, poster }` is its YouTube video, played right on its page. Nothing loads from YouTube until you press play. Armor Trims has no video yet, so its page shows `cover` instead.
- **Music (off for now):** waiting on a license for the track, so `music.enabled` in `src/data/site.js` is false and the MP3 is gitignored. When on, `lib/music.js` loops `public/audio/runaway.mp3` from the first click, tap, or key press (browsers block sound before that). It's turned down 15 dB, then scaled by the header's volume slider (50% to start, remembered between visits; the slider is curved, so 50% plays at 7% of that level). It pauses for videos and while the tab is hidden.
- **Short addresses:** an add-on's `shortcut` gives its page a second, short address: [wardenmods.com/guns](https://wardenmods.com/guns) opens Simple Arsenal. The build writes the same page there, and the app then shows its real address.
- **Clips:** the looping clips are silent videos that play by themselves like GIFs (`components/Clip.jsx`, made by `tools/build_clips.py`). Animated pictures (GIF, AVIF, WebP) play in slow motion on phones, so they're only the fallback for battery savers that block videos. Phones and slow connections get the `-small` files.
- **Gun guide:** `components/GunGuide.jsx` is Simple Arsenal's in-game gun guide on the page. Its stats and recipes are in `data/guns.js`.
- **Press kit:** [wardenmods.com/press/simple-arsenal](https://wardenmods.com/press/simple-arsenal) has clips, pictures, and GIFs for creators who showcase Simple Arsenal (`pages/PressKit.jsx`, `data/press.js`). It isn't linked, indexed, or in the sitemap. `tools/build_press.py` makes its files.
- **Images:** WebP in `public/img/<add-on>/`, made by `tools/build_images.py` from the original asset folders. That script is local only (gitignored) because it points at folders on my machine. After adding or changing a picture, run `python tools/build_variants.py`.
- **Loading:** `components/Img.jsx` offers each big picture in several widths (`public/img/sized/`), so phones get small files and slow connections the smallest (`lib/network.js`). Until a picture arrives, a blurred preview or a soft pulse holds its place. The build puts the styles inside each page and gives the script low priority, so text shows first.

## Structure

```
src/
  main.jsx              starts the app in the browser
  entry-server.jsx      renders a page to HTML for the build
  routes.jsx            the pages and their addresses
  App.jsx               layout: header, page, footer, scroll restoration
  pages/                Home (the Grid), AddonPage, NotFound
  components/           tiles, cards, banners, header/footer, volume control, download bar, video, section blocks
  hooks/useBannerFade   fades the add-on banner as you scroll
  lib/slides.js         page-slide direction
  lib/music.js          looping background music and its volume
  data/                 all site content
  styles/               tokens, base, grid, add-on pages, transitions
public/                 images, icons, favicon
tools/build_og.py       link-preview images
tools/build_guns.py     Simple Arsenal's gun pictures, shot in Blockbench from the pack's models
tools/build_materials.py  its ore and workbench pictures
tools/build_clips.py    its GIF-like looping clips (public/clips), cut from recorded footage
tools/build_gun_sounds.py  the gun clips' sound, mixed from the add-on's sound files (run after build_clips.py)
tools/build_key_art.py  Simple Arsenal's cover, tile, and banner, drawn from the same models
tools/build_variants.py smaller picture sizes and blurred previews
tools/check_layout.py   responsive check: screenshots every page on phone, tablet, and desktop
```

## Page slides

Same motion as the portfolio. The pages form one row: the Grid, then the add-ons in order, looping. Moving right along the row slides the new page in from the right; moving left, from the left. React Router's `viewTransition` runs the View Transitions API, and `lib/slides.js` sets the direction before each change, including the browser's back and forward buttons. The header holds still while the page slides. Browsers without View Transitions, and visitors who prefer reduced motion, get instant page changes.

## Run locally

```
npm install
npm run dev        # http://localhost:5173/
npm run build      # production build in dist/
npm run preview    # serve the build at http://localhost:4173/
npm run lint
```

Needs Node 20.15 or newer.

Responsive check (with `npm run preview` running; uses the installed Chrome):

```
python tools/check_layout.py shots
```

## Publish (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup: in the repo's Settings → Pages, set Source to **GitHub Actions**.

The site lives at wardenmods.com, set as the custom domain in Settings → Pages (with this kind of deploy, a `CNAME` file does nothing). The domain's DNS is at Cloudflare, with the records set to **DNS only** so GitHub can issue the HTTPS certificate. The old address, redstoneweewee.github.io/warden-creations, redirects there. If the domain ever changes, update `site.url` in `src/data/site.js` too.

## Credit

Layout and visual language come from my portfolio, which was inspired by [Studio Nikita](https://www.studio-nikita.com/) by Nikita Rochiramani. Not an official Minecraft product; not approved by or associated with Mojang or Microsoft.
