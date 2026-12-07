export function RoofPitchGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Roof pitch</h2>
      <p>
        Convert among rise, run, rafter length, degrees, percent, and the
        familiar x:12 pitch ratio.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Ratio = rise/run. Percent = 100×ratio. Degrees = atan(ratio). x:12 =
        12×ratio. Rafter = √(rise² + run²).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 4/12 example.</p>
    </article>
  );
}
