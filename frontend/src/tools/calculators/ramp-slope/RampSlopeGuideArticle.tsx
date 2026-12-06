export function RampSlopeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Ramp Slope Basics</h2>
      <p>
        Ramp slope can be expressed as a rise-to-run ratio, a percent grade, or
        an angle. Accessibility guidelines often cite 1:12 as a maximum for
        many unassisted wheelchair ramps.
      </p>
      <h2 id="formula">Geometry Formulas</h2>
      <p>
        For ratio 1:n, run = rise × n, angle = arctan(1/n), grade% = 100/n, and
        ramp length = √(run² + rise²). Turning layouts split the total rise
        across two runs and need level landings.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
