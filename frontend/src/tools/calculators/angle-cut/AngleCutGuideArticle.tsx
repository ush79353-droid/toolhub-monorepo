export function AngleCutGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Knee Bracing Angle Cuts</h2>
      <p>
        A knee brace is a diagonal member between a post and a beam. Cutting the
        ends so they sit flush requires the complementary angles α and β and the
        mark-off lengths along the plank that account for thickness.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Outer length C = √(A² + B²). Angle α = arccos(A / C) and β = 90° − α.
        With thickness t: knee sides aₚ = t / sin(α), bₚ = t / cos(α); mark-offs
        Cₐ = t / tan(α), Cʙ = t · tan(α); inner length c = C − Cₐ − Cʙ.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 40 cm / 60 cm worked example.</p>
    </article>
  );
}
