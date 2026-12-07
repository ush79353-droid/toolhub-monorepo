export function RoofShingleGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Roof shingles</h2>
      <p>
        Estimate sloped roof area from footprint and pitch, then convert to
        roofing squares and shingle bundles.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Multiplier = √(1+(n/12)²). Roof area = footprint × multiplier. One
        square = 100 ft² (9.290304 m²). Bundles = ceil(area ÷ coverage).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for typical bundle contents.</p>
    </article>
  );
}
