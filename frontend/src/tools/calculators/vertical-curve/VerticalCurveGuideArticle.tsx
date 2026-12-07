export function VerticalCurveGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Vertical curves</h2>
      <p>
        A parabolic vertical curve transitions between two roadway grades. This
        tool computes PVI and EVC elevations and optional stations along the
        curve.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Ex = EBVC + g₁x + (g₂ − g₁)x²/(2L). Grades are entered as percents and
        converted to decimals.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Source:{' '}
        <a
          href="https://www.omnicalculator.com/construction/vertical-curve"
          target="_blank"
          rel="noreferrer"
        >
          Omni Vertical Curve Calculator
        </a>
        .
      </p>
    </article>
  );
}
