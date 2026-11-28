export function RevisedTraumaScoreGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="patho" className="scroll-mt-24">
        <h2>The pathophysiology of trauma</h2>
        <p>
          The Revised Trauma Score summarizes early physiologic response using
          GCS, systolic blood pressure, and respiratory rate coded bands.
        </p>
      </section>
      <section id="why" className="scroll-mt-24">
        <h2>Why should we calculate RTS?</h2>
        <p>
          Weighted RTS supports trauma registry and outcome research contexts.
          Triage RTS (unweighted 0–12) is a separate quick sum of the same
          codes.
        </p>
      </section>
      <section id="how" className="scroll-mt-24">
        <h2>How to calculate RTS?</h2>
        <p>
          Map each vital to a 0–4 code, then compute weighted RTS = 0.9368×GCS +
          0.7326×SBP + 0.2908×RR. Apnea and absent pressure map to code 0.
        </p>
      </section>
      <section id="interp" className="scroll-mt-24">
        <h2>RTS interpretation and survival probability</h2>
        <p>
          Historical charts related RTS to survival probability in trauma
          populations. Treat any mapping as educational context, not a
          prediction for an individual patient.
        </p>
      </section>
      <section id="example" className="scroll-mt-24">
        <h2>Let&apos;s get an example!</h2>
        <p>
          Normal physiology codes 4/4/4 yield weighted RTS 7.8408 (and triage
          sum 12).
        </p>
      </section>
    </article>
  );
}
