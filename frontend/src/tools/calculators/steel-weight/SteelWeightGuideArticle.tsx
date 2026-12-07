export function SteelWeightGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Steel Weight</h2>
      <p>
        Estimate the mass of steel bars, hex stock, tubes, and plates from alloy
        density and geometry.
      </p>
      <h2 id="formula">Density × Volume</h2>
      <p>
        Round bar area is πD²/4. Multiply by length for volume, convert mm³ to
        m³ (÷ 1e9), then multiply by density and quantity. Carbon steel defaults
        to 7,840 kg/m³.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for Omni 12 mm rod and square-bar examples.</p>
    </article>
  );
}
