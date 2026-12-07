export function TonnageGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Aggregate Tonnage</h2>
      <p>
        Estimate how many metric tonnes of aggregate you need to cover an area
        to a chosen depth.
      </p>
      <h2 id="formula">Volume × Unit Weight</h2>
      <p>
        Volume = area × depth. Mass in kilograms is volume × unit weight;
        multiply by 0.001 for tonnes. Aggregate base course defaults to 2,242.6
        kg/m³.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni tonnage formula.</p>
    </article>
  );
}
