export function Sepsis3GuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="def" className="scroll-mt-24">
        <h2>Sepsis definition</h2>
        <p>
          Sepsis-3 defines sepsis as life-threatening organ dysfunction caused
          by a dysregulated host response to infection, operationalized as an
          acute SOFA increase ≥2.
        </p>
      </section>
      <section id="criteria" className="scroll-mt-24">
        <h2>Sepsis criteria</h2>
        <p>
          Suspected infection plus SOFA ≥2 (or acute rise ≥2). qSOFA ≥2 may
          prompt urgent evaluation outside the ICU but is not required for the
          definition.
        </p>
      </section>
      <section id="shock-def" className="scroll-mt-24">
        <h2>Septic shock definition</h2>
        <p>
          A subset of sepsis with profound circulatory and cellular/metabolic
          abnormalities associated with higher mortality.
        </p>
      </section>
      <section id="shock-criteria" className="scroll-mt-24">
        <h2>Septic shock criteria</h2>
        <p>
          Vasopressors required to maintain MAP ≥65 mmHg and serum lactate &gt;2
          mmol/L despite adequate volume resuscitation, in the presence of
          sepsis.
        </p>
      </section>
      <section id="implications" className="scroll-mt-24">
        <h2>Sepsis calculator – implications</h2>
        <p>
          This page is an educational decision screen. It cannot verify infection
          suspicion or adequacy of resuscitation. Use linked qSOFA and SOFA
          calculators for numeric scores.
        </p>
      </section>
    </article>
  );
}
