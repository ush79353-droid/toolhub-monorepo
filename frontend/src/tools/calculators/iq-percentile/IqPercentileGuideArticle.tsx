export function IqPercentileGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none dark:prose-invert">
      <h2 id="introduction">IQ Percentile Calculator</h2>
      <p>
        This calculator converts an IQ score to a percentile rank using a normal
        (Gaussian) distribution with a fixed mean of 100. It is a mathematical
        illustration — not an IQ test, screening tool, or substitute for qualified
        psychological assessment.
      </p>

      <h2 id="formula">Formula</h2>
      <p>
        With mean μ = 100 and standard deviation σ (15 or 16 on this page):
      </p>
      <ul>
        <li>
          <strong>z-score:</strong> z = (IQ − 100) / σ
        </li>
        <li>
          <strong>Percentile:</strong> percentile = 100 × Φ(z)
        </li>
      </ul>
      <p>
        Φ is the standard normal cumulative distribution function. This
        implementation evaluates Φ via the error function (erf), using Abramowitz
        &amp; Stegun coefficient 7.1.26 for numerical stability in the tails.
      </p>

      <h2 id="standard-deviations">Standard deviations</h2>
      <p>
        <strong>σ = 15</strong> matches the familiar Wechsler-class and
        Stanford-Binet convention (for example WAIS-IV-style scaling).{' '}
        <strong>σ = 16</strong> matches the Cattell Culture Fair III convention.
        Norms on real tests depend on the edition and reference population;
        changing σ here changes only the modeled spread, not a measured score.
      </p>

      <h2 id="how-to-use">How to use</h2>
      <ol>
        <li>Enter an IQ score (default 100 is a neutral mathematical example).</li>
        <li>
          Choose σ = 15 or σ = 16 to match the scale you are exploring.
        </li>
        <li>
          Read the percentile, z-score, and shaded normal curve (red = at or below
          your score; blue = above).
        </li>
      </ol>
      <p>
        Example: IQ 100 with σ = 15 gives z = 0 and the 50th percentile —
        half the modeled population at or below 100.
      </p>

      <section id="iq-percentile-faq" className="mt-8 scroll-mt-24">
        <h2>Frequently asked questions</h2>
        <p>
          See the FAQ accordion on this page for formula details, privacy, and
          limitations.
        </p>
      </section>
    </article>
  );
}