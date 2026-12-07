export function SandGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Sand Do I Need?</h2>
      <p>
        Estimate excavation sand volume and tonnes from length, width, and
        depth, with optional wastage and PKR cost by tonne or cubic metre.
      </p>
      <h2 id="formula">Volume and Weight</h2>
      <p>
        Volume = L × W × depth × (1 + waste%). Weight = volume × 1,601.948
        kg/m³. Depth is entered in centimetres.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for density notes.</p>
    </article>
  );
}
