export function BoltTorqueGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Bolt Torque Calculator Does</h2>
      <p>
        Estimate tightening torque from a desired clamping force (or the reverse)
        using Omni&apos;s approximate K and lubrication factors.
      </p>
      <h2 id="formula">How Torque Is Estimated</h2>
      <p>
        T = K F d (1 − l/100). Diameter is converted from mm to meters. This does
        not replace manufacturer torque charts.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
