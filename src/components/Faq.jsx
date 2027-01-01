// Questions players search for, at the end of each add-on page. Three are the same everywhere;
// the rest are the add-on's own `faq` in data/addons.js.
export default function Faq({ addon }) {
  return (
    <section className="cs-section" id="faq">
      <div className="prose">
        <span className="num">{String(addon.sections.length + 1).padStart(2, "0")} · FAQ</span>
        <h2 className="h2">{addon.name} questions, answered</h2>
      </div>
      <div className="faq">
        {[...addon.faq, ...commonQuestions(addon)].map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function commonQuestions({ name, downloads, links }) {
  const install = downloads?.res && downloads?.bhv
    ? "Download the resource pack (RES) and the behavior pack (BHV) from this page, then open each file and Minecraft imports it. Last, add both packs to your world in its settings."
    : `Download it from its ${links.mcpedl ? "MCPEDL" : "CurseForge"} page, then open the file and Minecraft imports it. Last, add the packs to your world in its settings.`;
  return [
    { q: `How do I install ${name}?`, a: install },
    { q: `Is ${name} free?`, a: `Yes, ${name} is a free add-on.` },
    { q: `Does ${name} work on Java Edition?`, a: `No. ${name} is an add-on (what many players call a mod) for Minecraft Bedrock Edition.` },
  ];
}
