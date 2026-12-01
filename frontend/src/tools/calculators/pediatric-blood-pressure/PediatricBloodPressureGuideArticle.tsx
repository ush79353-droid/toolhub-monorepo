export function PediatricBloodPressureGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24">
        <h2>What is normal blood pressure for a child?</h2>
        <p>
          Pediatric blood pressure is interpreted by age, sex, and height.
          Readings below the 90th percentile (and below fixed adolescent
          cutoffs when applicable) are generally considered normal in the AAP
          2017 screening framework.
        </p>
      </section>
      <section id="how" className="scroll-mt-24">
        <h2>How to use the pediatric blood pressure calculator</h2>
        <p>
          Enter age (months or years), sex, height, and measured systolic and
          diastolic pressures in mmHg. The tool returns independent systolic and
          diastolic percentiles plus an overall educational category.
        </p>
      </section>
      <section id="method" className="scroll-mt-24">
        <h2>How to calculate pediatric blood pressure</h2>
        <p>
          Height is mapped with CDC 2000 LMS charts, then matched to the nearest
          AAP 2017 height column. Age is interpolated between whole-year table
          rows. Systolic and diastolic percentiles come from Gaussian parameters
          fitted to the published P50/P90/P95 points. Ages 13–17 years use
          absolute AAP adolescent category rules.
        </p>
      </section>
    </article>
  );
}
