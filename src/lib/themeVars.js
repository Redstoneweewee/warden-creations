// An add-on's colors as the --t-* custom properties that .themed (styles/tokens.css) maps onto the shared
// tokens, so one inline style serves both light and dark mode.
export function themeVars({ theme }) {
  const { light: l, dark: d } = theme;
  return {
    "--t-accent": l.accent,
    "--t-soft": l.soft,
    "--t-ink": l.ink,
    "--t-tile": l.tile,
    "--t-deep": l.deep,
    "--t-accent-d": d.accent,
    "--t-soft-d": d.soft,
    "--t-ink-d": d.ink,
    "--t-tile-d": d.tile,
    "--t-eyebrow-d": d.eyebrow ?? d.accent,
  };
}
