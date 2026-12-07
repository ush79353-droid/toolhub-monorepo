export function ThreadGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Metric threads</h2>
      <p>
        This calculator follows ISO metric V-thread geometry (60°) and Omni’s
        published tolerance-grade equations for external and internal limits.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        H = P√3/2. Basic pitch diameter d₂ = d − (3/4)H. Basic minor diameter d₁
        = d − (5/4)H. Limits apply fundamental deviations es/EI and grade
        tolerances T_d, T_d₂, T_D₁, T_D₂.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Traceability:{' '}
        <a
          href="https://www.omnicalculator.com/construction/thread"
          target="_blank"
          rel="noreferrer"
        >
          Omni Thread Calculator
        </a>
        . Verify critical fits against ISO 965.
      </p>
    </article>
  );
}
