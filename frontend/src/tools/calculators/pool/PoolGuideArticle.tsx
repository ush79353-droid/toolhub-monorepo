export function PoolGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Pool volume</h2>
      <p>
        Estimate swimming-pool fill volume from plan shape and shallow/deep
        depths, then optionally cost the water.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Average depth = (d₁ + d₂)/2. Rectangle volume = L×W×avg depth. Oval
        volume = (π×L×W/4)×avg depth. Convert m³ to litres ×1000.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 50×12 ft example.</p>
    </article>
  );
}
