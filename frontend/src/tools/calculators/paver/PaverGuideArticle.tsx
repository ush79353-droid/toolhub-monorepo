export function PaverGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Paver Calculator Does</h2>
      <p>
        Estimate how many pavers you need from rectangle project area and pieces
        per square metre, with optional material and installation costs.
      </p>
      <h2 id="formula">Area and Count Formula</h2>
      <p>
        Area = width × length (× rectangle count). Count = ceil(area × pavers per
        m²). From brick size, pavers/m² = 1 / (paver width × length in m).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
