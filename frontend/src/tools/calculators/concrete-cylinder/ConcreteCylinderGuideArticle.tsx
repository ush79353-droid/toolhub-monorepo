export function ConcreteCylinderGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Concrete Cylinders</h2>
      <p>
        Estimate concrete volume for test cylinders or cast cylinders, then
        convert to premix bags or site-mix cement, sand, and gravel.
      </p>
      <h2 id="formula">Volume</h2>
      <p>
        V = π (d/2)² h per cylinder (cm³). Multiply by quantity, apply waste,
        then bags = ceil(ρ · V_m³ / bag size) or split volume by mix parts.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 10 × 20 cm example.</p>
    </article>
  );
}
