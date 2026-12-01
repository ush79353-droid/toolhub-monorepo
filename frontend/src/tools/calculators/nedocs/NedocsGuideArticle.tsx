export function NedocsGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="about" className="scroll-mt-24">
        <h2>The National Emergency Department Overcrowding Scale (NEDOCS)</h2>
        <p>
          Weiss and colleagues published NEDOCS to quantify emergency-department
          overcrowding from census, boarding, critical-care load, and wait times
          (Acad Emerg Med 2004).
        </p>
      </section>

      <section id="formula" className="scroll-mt-24">
        <h2>How do you calculate NEDOCS score?</h2>
        <p>
          score = −20 + 85.8×(ED patients/ED beds) + 600×(admits/hospital beds)
          + 13.4×(critical care) + 0.93×(admit boarding wait h) +
          5.64×(waiting-room / door-to-bed wait h). Minutes convert by ÷60.
        </p>
      </section>

      <section id="interpret" className="scroll-mt-24">
        <h2>How do you interpret NEDOCS score?</h2>
        <p>
          Common educational bands: 0–20 not busy; 21–60 busy; 61–100 extremely
          busy; 101–140 overcrowded; 141–180 severely overcrowded; ≥181
          dangerously overcrowded. Local operations may use different thresholds.
        </p>
      </section>
    </article>
  );
}
