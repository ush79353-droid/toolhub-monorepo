export function BendingStressGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Bending Stress Calculator Does</h2>
      <p>
        Estimate maximum elastic bending stress for square, rectangular, and
        circular solid sections from an applied bending moment.
      </p>
      <h2 id="formula">How Stress Is Calculated</h2>
      <p>
        σ = M c / I = M / S. For a square of side a, I = a⁴/12, c = a/2, and S =
        a³/6. Optional Ix, c, and Sx values can be shown without changing the
        result.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
