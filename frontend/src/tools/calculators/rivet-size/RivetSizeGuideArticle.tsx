export function RivetSizeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Rivet Sizing</h2>
      <p>
        Rivet shank diameter and length depend on the thickest plate and the
        total clamping thickness of all layers being fastened.
      </p>
      <h2 id="formula">Diameter and Length</h2>
      <p>
        Minimum diameter D_min = 3 × t_max, then select the next standard
        diameter D. Closing-head allowance A = D × c. Shank length L = total
        clamping thickness + A. Hole min/max come from the matched rivet chart
        row.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
