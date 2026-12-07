export function SagGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What Is SAG?</h2>
      <p>
        SAG (sagitta) is the depth of a circular arc from its chord. Enter any
        two of radius, chord diameter, and sag to solve the third.
      </p>
      <h2 id="formula">Sagitta Formula</h2>
      <p>
        sag = R − √(R² − (D/2)²) with D ≤ 2R. Diameter and radius have matching
        inverse formulas when sag is known.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni worked example.</p>
    </article>
  );
}
