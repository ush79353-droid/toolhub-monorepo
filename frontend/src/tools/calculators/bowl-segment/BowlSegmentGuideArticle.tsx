export function BowlSegmentGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Segmented Bowls</h2>
      <p>
        Segmented woodturning builds rings from identical staves glued into a
        polygon, then stacks rings on a lathe. Accurate miter angle and stave
        lengths keep joints tight.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Cutting angle α = 180° / n. Outer length Lₒ = 2·tan(α)·(Rₒ + aₒ). Inner
        length Lᵢ = 2·sin(α)·(Rᵢ − aᵢ). Segment thickness Tₛ = (Rₒ + aₒ) −
        cos(α)·(Rᵢ − aᵢ). Inner radius defaults to Rₒ − ring thickness.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 9-segment and 0.843 in examples.</p>
    </article>
  );
}
