export function PediatricBloodTransfusionVolumeGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="why" className="scroll-mt-24">
        <h2>Why do I need a blood transfusion volume calculator?</h2>
        <p>
          Pediatric RBC dosing often uses a simple weight-and-hemoglobin rule of
          thumb so clinicians can estimate milliliters of product needed for a
          target rise. This page reproduces that educational arithmetic.
        </p>
      </section>
      <section id="values" className="scroll-mt-24">
        <h2>
          Which values do I need to estimate the blood transfusion volume for
          children?
        </h2>
        <p>
          You need body weight, the desired hemoglobin increase in g/dL, and the
          product hematocrit percent of the unit being transfused.
        </p>
      </section>
      <section id="formula" className="scroll-mt-24">
        <h2>What’s the formula for blood transfusion volume?</h2>
        <p>
          volume (mL) = weight (kg) × desired Hb rise (g/dL) × 3 ÷ (product Hct
          as a fraction). A 60% product becomes 0.60 in the denominator (Davies
          et al. teaching equation).
        </p>
      </section>
    </article>
  );
}
