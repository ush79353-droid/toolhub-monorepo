export function SteelPlateWeightGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Steel Plate Weight</h2>
      <p>
        Estimate plate mass from steel alloy density and cut geometry —
        rectangular, square, circular, or a custom area.
      </p>
      <h2 id="formula">Density × Volume</h2>
      <p>
        Volume = plate area × thickness. Convert cm³ to m³ (÷ 1,000,000), then
        multiply by density in kg/m³ and by quantity. Carbon steel defaults to
        7,840 kg/m³; mild steel uses 7,870 kg/m³.
      </p>
    </article>
  );
}

