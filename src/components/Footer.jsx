import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span className="links">
          <a href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href={site.curseforge} target="_blank" rel="noopener noreferrer">CurseForge</a>
          <a href={site.mcpedl} target="_blank" rel="noopener noreferrer">MCPEDL</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </span>
        <span>© {new Date().getFullYear()} Warden Creations</span>
        <span className="credit">
          Made by <a href={site.portfolio} target="_blank" rel="noopener noreferrer">Leifeng Chen</a>. Not an official Minecraft product; not approved by or associated with Mojang or Microsoft.
        </span>
      </div>
    </footer>
  );
}
