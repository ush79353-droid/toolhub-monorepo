export function ConcreteColumnGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Concrete Columns</h2>
      <p>
        Estimate concrete volume for round, rectangular, or square columns, then
        convert to premix bags or site-mix cement, sand, and gravel.
      </p>
      <h2 id="formula">Volume</h2>
      <p>
        Round: V = π d² h / 4. Rectangular: V = width × depth × height. Square: V
        = side² × height. Multiply by quantity, apply waste, then bags =
        ceil(ρ·V / bag size) or split V by mix parts.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 30 cm × 3 m round example.</p>
    </article>
  );
}
