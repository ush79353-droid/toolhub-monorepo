export function SizeToWeightGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Size to weight</h2>
      <p>
        Estimate the mass of a solid rectangular box from centimetre dimensions
        and material density in kg/m³.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Volume (cm³) = L×W×H. Mass (kg) = density × (volume ÷ 1,000,000).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni iron-cube example.</p>
    </article>
  );
}
