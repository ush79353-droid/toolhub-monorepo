export function MaddreyGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is Maddrey DF?</h2>
      <p>
        Maddrey&apos;s (modified) discriminant function is a simple score used
        historically when discussing prognosis in severe alcohol-associated
        hepatitis. It combines the prolonging of prothrombin time versus a
        control with total bilirubin. This page is educational only.
      </p>

      <h2 id="formula">Formula</h2>
      <p>
        MDF = 4.6 × (patient PT − control PT) + total bilirubin (mg/dL). Control
        PT often defaults near 12 seconds on laboratory assays. Example: PT 14
        s, control 12 s, bilirubin 2 mg/dL → 4.6 × 2 + 2 = 11.2.
      </p>

      <h2 id="interpretation">Interpretation</h2>
      <p>
        An MDF higher than 32 is frequently cited as a poor-prognosis threshold
        in this disease context. Threshold language varies by source (&gt;32 vs
        other cutoffs); we follow the screenshot&apos;s &quot;higher than
        32&quot; wording for display. Never treat the number as a standalone
        diagnosis or as steroid/transplant advice.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>
        See the FAQ accordion for calculation details, the &gt;32 threshold, and
        clinical limits.
      </p>
    </article>
  );
}
