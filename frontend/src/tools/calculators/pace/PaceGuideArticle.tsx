export function PaceGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="pace-vs-speed">Pace vs Speed</h2>
      <p>
        Pace is how long it takes to cover a unit of distance (min/km or
        min/mi). Speed is how much distance you cover per unit of time (km/h or
        mph). They are reciprocals of each other once units are aligned.
      </p>
      <h2 id="riegel">Race Prediction</h2>
      <p>
        Predicting another race distance uses Peter Riegel&apos;s 1977 formula{' '}
        <strong>T₂ = T₁ × (D₂/D₁)^1.06</strong>. It accounts for the fact that
        faster paces are harder to sustain over longer distances. Accuracy is
        best for efforts roughly between a few minutes and about four hours,
        assuming you are trained for the target event.
      </p>
      <h2 id="comparison">Comparison Levels</h2>
      <p>
        The six-level legend (World Record through Beginner) places your previous
        race pace on educational anchors. Elite/fast figures align with Omni FAQ
        km/h examples; remaining bands are illustrative. Use them for orientation,
        not selection or ranking decisions.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
