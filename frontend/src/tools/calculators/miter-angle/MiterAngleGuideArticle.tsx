export function MiterAngleGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Miter angle</h2>
      <p>
        Find miter cut angles for equal or unequal board widths that meet at
        joint angle θ. Outputs α (board A) and β (board B) with α + β = θ.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Narrower angle = arctan(n·sinθ / (m + n·cosθ)); wider = θ − narrower.
        Equal widths reduce to θ/2. Miter-saw dial ≈ |90° − miter angle|.
      </p>
    </article>
  );
}

