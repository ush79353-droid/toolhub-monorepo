export function ShockIndexGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="how" className="scroll-mt-24">
        <h2>How to calculate the shock index</h2>
        <p>
          Shock Index (SI) = heart rate ÷ systolic blood pressure. Basic SI is
          available from HR and SBP alone.
        </p>
      </section>
      <section id="modified" className="scroll-mt-24">
        <h2>Modified formulas</h2>
        <p>
          With diastolic pressure, MAP ≈ (SBP + 2×DBP)/3 and Modified Shock
          Index (MSI) = HR ÷ MAP.
        </p>
      </section>
      <section id="age" className="scroll-mt-24">
        <h2>Age shock index</h2>
        <p>
          When disclosed, age-adjusted SI = age in years × SI. Expand the age
          section to enter years.
        </p>
      </section>
    </article>
  );
}
