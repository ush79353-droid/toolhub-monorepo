export function FloorJoistGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Floor Joist Calculator Does</h2>
      <p>
        Estimate how many floor and end joists you need (with waste and PKR
        cost), or estimate a deflection-limited maximum span using AWC 2021
        modulus of elasticity values.
      </p>
      <h2 id="formula">Count, Cost, and Span Formulas</h2>
      <p>
        Count: n = ceil(1 + (perpendicular dim − thickness)/spacing). Span: I =
        w h³/12, u = area load × spacing, δ = L/N = 5uL⁴/(384EI).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
