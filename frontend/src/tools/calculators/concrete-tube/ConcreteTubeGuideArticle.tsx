export function ConcreteTubeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Concrete Tubes</h2>
      <p>
        Estimate hollow-cylinder concrete volume, premix bag count, and optional
        PKR costs from outer/inner diameters and height.
      </p>
      <h2 id="formula">Volume</h2>
      <p>
        V = π·h·(Do² − Di²)/4 × quantity. Apply waste, then weight = ρ·V and bags
        = ceil(weight / bag size). Prefer bag price over volume price when both
        are set.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the hollow-tube volume formula.</p>
    </article>
  );
}
