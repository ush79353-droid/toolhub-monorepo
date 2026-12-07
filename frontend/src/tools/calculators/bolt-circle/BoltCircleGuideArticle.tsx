export function BoltCircleGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Bolt Circle</h2>
      <p>
        A bolt circle is the circle through the centers of equally spaced holes
        on a flange or mounting plate. Coordinates feed CAD, CNC, and layout.
      </p>
      <h2 id="formula">Coordinates</h2>
      <p>
        With step B = 360° / n and first angle A: θᵢ = A + i·B. Then xᵢ = xₑ +
        R·cos(θᵢ) and yᵢ = yₑ + R·sin(θᵢ), using standard mathematical angles
        from the positive x-axis, counterclockwise.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 5×50 mm example table.</p>
    </article>
  );
}
