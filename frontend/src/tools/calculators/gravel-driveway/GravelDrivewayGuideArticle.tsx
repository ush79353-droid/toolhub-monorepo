export function GravelDrivewayGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Gravel driveway</h2>
      <p>
        Estimate crushed stone volume for a rectangular driveway from length,
        width, and depth, then optionally convert to tonnes and material cost.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Volume = L × W × depth (with depth converted to metres). Weight = volume
        × density (Omni default 1.25 t/m³). Cost = volume × price per cubic
        metre.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 100 m × 3 m × 15 cm example.</p>
    </article>
  );
}
