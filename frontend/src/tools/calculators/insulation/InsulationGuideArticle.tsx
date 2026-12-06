export function InsulationGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What R-Value Means</h2>
      <p>
        R-value measures thermal resistance. Higher R means better resistance to
        heat flow for a given thickness.
      </p>
      <h2 id="formula">How Total R Is Calculated</h2>
      <p>
        For each layer, multiply the material&apos;s R-value per inch by its
        thickness in inches, then sum the layers. Convert to RSI by dividing by
        5.6785917.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
