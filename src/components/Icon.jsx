// A symbol from public/icons/sprite.svg (brand marks trimmed from the portfolio's sprite).
const SPRITE = `${import.meta.env.BASE_URL}icons/sprite.svg?v=1`;

export default function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`${SPRITE}#${name}`} />
    </svg>
  );
}

export function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7.5" height="7.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" />
      <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg className="ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

// A speaker whose waves follow the level (0 to 1); a cross when it's silent
export function VolumeIcon({ level }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
      <path d="M3 9h4l5-4.5v15L7 15H3z" fill="currentColor" strokeLinejoin="round" />
      {level === 0 && <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}
      {level > 0 && <path d="M16 9.5a4 4 0 0 1 0 5" />}
      {level > 0.5 && <path d="M18.8 6.5a8.4 8.4 0 0 1 0 11" />}
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

// The slanted divider between a tile's text and its art, at the portfolio's ~2% angle
export function TileSlant() {
  return (
    <svg className="tile-slant" viewBox="0 0 1000 22" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="cut" d="M0 0H1000V21L0 1.5Z" />
      <path className="line" d="M0 1.5L1000 21" />
    </svg>
  );
}

// For the clips' small play and pause button
export function PlaySolidIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15L19.5 12z" /></svg>;
}

export function PauseIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4.2v14H6zM13.8 5H18v14h-4.2z" /></svg>;
}
