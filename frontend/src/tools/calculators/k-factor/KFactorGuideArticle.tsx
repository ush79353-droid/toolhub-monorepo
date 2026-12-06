export function KFactorGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What the K-Factor Is</h2>
      <p>
        The K-factor locates the neutral axis inside the sheet thickness during a
        bend: t = K × T. It links thickness, inside radius, and bend angle to
        bend allowance.
      </p>
      <h2 id="formula">Bend Allowance Formulas</h2>
      <p>
        BA = (πθ/180)(Ri + K T); K = 180·BA/(πθT) − Ri/T; t = K T (θ in degrees).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
