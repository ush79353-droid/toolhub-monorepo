export function TrumpsWallGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">About this estimate</h2>
      <p>
        This tool mirrors Omni’s “Trump’s Wall Calculator” — a simplified
        precast T-panel cost model built for illustration, not procurement.
      </p>
      <h2 id="formula">Cost model</h2>
      <p>
        Concrete volume from T-panel geometry, manufacturing at a reinforced
        precast unit price, truck freights over an assumed haul distance,
        per-panel assembly, optional guards, and 15%/year maintenance on
        construction cost.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Source:{' '}
        <a
          href="https://www.omnicalculator.com/construction/trump"
          target="_blank"
          rel="noreferrer"
        >
          Omni Trump&apos;s Wall Calculator
        </a>
        .
      </p>
    </article>
  );
}
