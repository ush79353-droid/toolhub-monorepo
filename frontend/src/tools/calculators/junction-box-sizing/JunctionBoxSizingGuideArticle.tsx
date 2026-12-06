export function JunctionBoxSizingGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Junction Box Sizer Does</h2>
      <p>
        Estimate minimum internal junction/pull box width and height from conduit
        trade sizes using NEC 2020 Article 314.28.
      </p>
      <h2 id="formula">NEC 2020 314.28 Rules</h2>
      <p>
        Straight: ≥ 8 × largest trade diameter. Angle: ≥ 6 × largest + sum of
        other trade diameters in the same row. Use the maximum constraint for
        each dimension.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
