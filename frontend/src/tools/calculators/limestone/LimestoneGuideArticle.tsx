export function LimestoneGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Calculate Limestone</h2>
      <p>
        Multiply bed length, width, and depth for volume, add waste, then
        multiply by limestone density for mass. Optional PKR prices estimate
        project cost.
      </p>
      <h2 id="formula">Volume and Weight Formulas</h2>
      <p>
        V = L × W × d; V_needed = V × (1 + waste%/100); mass = V_needed × ρ.
        Crushed default ρ = 2,410 kg/m³.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for density notes.</p>
    </article>
  );
}
