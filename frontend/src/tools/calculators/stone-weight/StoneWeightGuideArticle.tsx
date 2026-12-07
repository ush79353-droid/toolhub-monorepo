export function StoneWeightGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Stone Volume and Weight</h2>
      <p>
        Estimate circular or rectangular stone area, volume, and weight from
        dimensions and a material density.
      </p>
      <h2 id="formula">Area × Thickness × Density</h2>
      <p>
        Circular area is πr²; rectangular area is length × width. Volume =
        area × thickness. Weight = density × volume × quantity, reported in
        tonnes. Optional cost multiplies tonnes by price per tonne.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for Omni volume and granite slab examples.</p>
    </article>
  );
}
