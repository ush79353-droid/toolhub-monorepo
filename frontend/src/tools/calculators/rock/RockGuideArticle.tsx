export function RockGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Rock Do I Need?</h2>
      <p>
        Estimate rectangular rock-fill volume and weight using rock gravel
        density 1,800 kg/m³, with an optional waste allowance.
      </p>
      <h2 id="formula">Volume, Weight, and Waste</h2>
      <p>
        Volume = length × width × depth. Weight = volume × density. Final weight
        multiplies by (1 + waste%) when waste is enabled. Depth is entered in
        centimetres.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 4 × 2 m worked example.</p>
    </article>
  );
}
