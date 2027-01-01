import { music, site } from "../data/site";
import { chooseAnalytics, useAnalyticsChoice } from "../lib/analytics";

export default function Footer() {
  const choice = useAnalyticsChoice();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span className="links">
          <a href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href={site.curseforge} target="_blank" rel="noopener noreferrer">CurseForge</a>
          <a href={site.mcpedl} target="_blank" rel="noopener noreferrer">MCPEDL</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </span>
        {/* The built HTML carries the year of the build, which can trail the browser's */}
        <span suppressHydrationWarning>© {new Date().getFullYear()} Warden Creations</span>
        {music.enabled && (
          <span className="credit">
            Music provided by {music.label}: {music.artists} - {music.title},{" "}
            <a href={music.href} target="_blank" rel="noopener noreferrer">{music.href.replace("https://", "")}</a>
          </span>
        )}
        <span className="credit">
          Made by <a href={site.portfolio} target="_blank" rel="noopener noreferrer">Leifeng Chen</a>. Not an official Minecraft product; not approved by or associated with Mojang or Microsoft.
        </span>
        {site.analyticsId && (
          <span className="credit">
            This site uses <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Analytics</a> to count visits.
            {(choice === "granted" || choice === "denied") && (
              <>{" "}<button type="button" className="text-btn" onClick={() => chooseAnalytics("ask")}>Change my cookie choice</button></>
            )}
          </span>
        )}
      </div>
    </footer>
  );
}
