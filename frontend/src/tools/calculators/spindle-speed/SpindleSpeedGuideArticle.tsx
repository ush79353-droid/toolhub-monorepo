export function SpindleSpeedGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Spindle Speed</h2>
      <p>
        Spindle speed links cutting speed and workpiece (or tool) diameter.
        Feed rate then follows from spindle RPM, tooth count, and feed per
        tooth.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Nₛ = 1000·V/(π·D). Feed rate in mm/min = Nₛ·z·Fₜ; convert to m/min by
        dividing by 1000.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
