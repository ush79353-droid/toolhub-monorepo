export function PitchDiameterGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What Is Pitch Diameter?</h2>
      <p>
        Pitch diameter (d₂ / D₂) is the cylinder diameter through a screw
        thread where crest and root widths match. It is the primary fit
        dimension for metric bolts and nuts.
      </p>
      <h2 id="formula">Metric Formulas</h2>
      <p>
        Basic pitch diameter: d₂ = d − 3√3·P/8 ≈ d − 0.649519·P. External
        limits use fundamental deviation es (e/f/g/h) and tolerance Td₂ =
        k·(90·P⁰·⁴·d⁰·¹)/1000. Internal threads use EI (G/H) with the same
        Td₂ model and opposite zone direction.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
