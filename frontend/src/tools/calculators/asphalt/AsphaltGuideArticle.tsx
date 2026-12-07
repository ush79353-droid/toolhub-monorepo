export function AsphaltGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Asphalt Quantity</h2>
      <p>
        Estimate asphalt (blacktop) volume and tonnage for driveways, patches,
        and pavement from length, width or area, and thickness. Optional PKR per
        tonne gives a material cost only.
      </p>
      <h2 id="formula">Volume and Weight</h2>
      <p>
        Area = length × width. Volume = area × thickness (cm → m). Weight
        (tonnes) = volume × density ÷ 1000. Default density is 2,400 kg/m³
        (Omni conservative default; typical mixes ~2,200–2,400 kg/m³).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 7×6 m / 4.83 t example.</p>
    </article>
  );
}
