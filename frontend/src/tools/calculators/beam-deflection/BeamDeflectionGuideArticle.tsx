export function BeamDeflectionGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Beam Deflection Calculator Does</h2>
      <p>
        Estimate the maximum elastic deflection of simply-supported or
        cantilever beams for common load cases using closed-form Euler–Bernoulli
        equations.
      </p>
      <h2 id="formula">How Deflection Is Calculated</h2>
      <p>
        Midspan point load uses P L³/(48 E I). Uniform simply-supported load uses
        5 w L⁴/(384 E I). Cantilever end point load uses P L³/(3 E I). Off-center
        and moment cases use the Omni-tabulated closed forms. Enter E and Ix, or
        EI alone.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
