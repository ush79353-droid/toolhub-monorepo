export function PlateWeightGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Calculate Plate Weight</h2>
      <p>
        Multiply plate area by thickness for volume, then by material density
        and quantity for total mass.
      </p>
      <h2 id="formula">Area × Thickness × Density</h2>
      <p>
        Rectangular: A = L × W. Circular: A = π(D/2)². Mass = A × t × ρ × n.
        Silver default ρ = 10,500 kg/m³.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for silver density.</p>
    </article>
  );
}
