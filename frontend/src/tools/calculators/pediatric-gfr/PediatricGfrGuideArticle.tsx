export function PediatricGfrGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24">
        <h2>What is GFR?</h2>
        <p>
          Glomerular filtration rate estimates how well the kidneys clear waste.
          Pediatric tools report indexed eGFR in mL/min/1.73 m² from height and
          blood markers such as creatinine, cystatin C, and BUN.
        </p>
      </section>
      <section id="how" className="scroll-mt-24">
        <h2>How to calculate GFR?</h2>
        <p>
          This page shows three legacy pediatric estimates: bedside Schwartz
          (0.413 × height_cm / SCr), CKiD cystatin-only, and the 2009 combined
          creatinine–cystatin–BUN equation. Only methods with complete inputs
          are shown. Age-dependent CKiD U25 is a separate family of equations.
        </p>
      </section>
      <section id="alarm" className="scroll-mt-24">
        <h2>What levels of GFR are alarming?</h2>
        <p>
          Persistently reduced eGFR and clinical context determine CKD staging.
          Use laboratory-confirmed values and specialist guidance — this
          calculator is educational only.
        </p>
      </section>
    </article>
  );
}
