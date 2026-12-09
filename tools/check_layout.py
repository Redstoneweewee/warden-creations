"""Responsive check against `npm run preview` (port 4173): full-page screenshots of every page at phone,
tablet, and desktop widths in light and dark, plus a report of anything wider than the viewport,
broken images, and console errors.
    python tools/check_layout.py [out_dir] [--pages home,minecraft-fortify] [--schemes dark]
"""
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "http://localhost:4173/warden-creations"
SLUGS = ["minecraft-fortify", "simple-arsenal", "warden-equipment", "armor-trims", "copper-golem", "gilded-netherite",
         "glowing-obsidian", "phantom-equipment", "amethyst-equipment", "emerald-equipment", "copper-equipment"]
VIEWPORTS = {"phone": (375, 812), "tablet": (768, 1024), "desktop": (1366, 900)}

args = sys.argv[1:]
out = Path(args[0] if args and not args[0].startswith("--") else "shots")
pages = ["home"] + SLUGS
schemes = ["light", "dark"]
if "--pages" in args:
    pages = args[args.index("--pages") + 1].split(",")
if "--schemes" in args:
    schemes = args[args.index("--schemes") + 1].split(",")
out.mkdir(parents=True, exist_ok=True)

OVERFLOW_JS = """() => {
  const w = document.documentElement.clientWidth, bad = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width && (r.right > w + 1 || r.left < -1) && !el.closest('.cs-section .num, svg, .skip')) {
      bad.push((el.className && el.className.baseVal === undefined ? el.className : el.tagName) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
    }
  }
  const broken = [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src);
  return { scrollW: document.documentElement.scrollWidth, w, bad: bad.slice(0, 8), broken };
}"""

report = {}
with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")  # the installed Chrome: no Playwright browser download needed
    for scheme in schemes:
        for vname, (w, h) in VIEWPORTS.items():
            ctx = browser.new_context(viewport={"width": w, "height": h}, color_scheme=scheme,
                                      device_scale_factor=1, is_mobile=vname == "phone", has_touch=vname != "desktop")
            page = ctx.new_page()
            errors = []
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(str(e)))
            for name in pages:
                url = BASE + "/" if name == "home" else f"{BASE}/addons/{name}"
                page.goto(url, wait_until="networkidle")
                # Load every lazy image before measuring
                page.evaluate("""async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } scrollTo(0, 0); }""")
                page.wait_for_load_state("networkidle")
                info = page.evaluate(OVERFLOW_JS)
                info["errors"] = errors[:]
                errors.clear()
                report[f"{scheme}/{vname}/{name}"] = info
                page.screenshot(path=str(out / f"{scheme}-{vname}-{name}.png"), full_page=True)
            ctx.close()
    browser.close()

problems = {k: v for k, v in report.items() if v["scrollW"] > v["w"] or v["bad"] or v["broken"] or v["errors"]}
print(json.dumps(problems, indent=1) if problems else f"OK: {len(report)} page/viewport/scheme combos, no overflow, broken images, or errors")
