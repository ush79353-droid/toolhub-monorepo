export function RiverRockGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much River Rock?</h2>
      <p>
        Estimate river rock volume and tonnes from length, width, and depth,
        with wastage. Optional PKR prices estimate cost by tonne or cubic metre.
      </p>
      <h2 id="formula">Volume, Waste, and Weight</h2>
      <p>
        Raw volume = L × W × depth. Volume needed = raw × (1 + waste%). Mass =
        volume × 1,425 kg/m³ for standard river rock. Depth is entered in
        centimetres.
      </p>
    </article>
  );
}

