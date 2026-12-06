export function LandscapeRockGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Calculate Landscape Rock</h2>
      <p>
        Measure the bed, choose a finished rock depth (often 5–8 cm), then
        convert area × depth into cubic metres. Add a waste allowance before
        ordering.
      </p>
      <h2 id="formula">Volume Formulas</h2>
      <p>
        Rectangular: A = L × W. Circular: A = π(D/2)². Base volume V = A × d.
        Order volume = V × (1 + waste%/100).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for waste-factor guidance.</p>
    </article>
  );
}
