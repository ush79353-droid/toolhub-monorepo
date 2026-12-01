export function PecarnGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="criteria" className="scroll-mt-24">
        <h2>What are the PECARN criteria for a head injury?</h2>
        <p>
          Age-specific predictors identify children at very low risk of
          clinically important traumatic brain injury after blunt head trauma
          (Kuppermann et al., Lancet 2009).
        </p>
      </section>
      <section id="how" className="scroll-mt-24">
        <h2>How to correctly use the PECARN calculator?</h2>
        <p>
          Choose age, answer whether any high-risk signs are present, then — if
          not — whether any intermediate predictors are present. Incomplete
          answers never count as low risk.
        </p>
      </section>
      <section id="algorithm" className="scroll-mt-24">
        <h2>PECARN score algorithm</h2>
        <p>
          High-risk → CT recommended. Intermediate → observation vs CT. All
          negative → CT not recommended for detecting ciTBI when the rule
          applies.
        </p>
      </section>
    </article>
  );
}
