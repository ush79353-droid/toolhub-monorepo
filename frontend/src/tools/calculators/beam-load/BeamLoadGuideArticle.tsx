export function BeamLoadGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Beam Load Calculator Does</h2>
      <p>
        Find vertical support reactions for a simply-supported beam carrying up
        to ten point loads.
      </p>
      <h2 id="formula">How Reactions Are Calculated</h2>
      <p>
        RB = Σ(Fi × xi) / L and RA = ΣFi − RB, with xi measured from support A.
        Beam self-weight is omitted unless entered as a load.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
