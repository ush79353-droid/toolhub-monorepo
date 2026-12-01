export function MortalityRateGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="meaning" className="scroll-mt-24">
        <h2>What does mortality rate mean?</h2>
        <p>
          Mortality rates describe deaths relative to a defined population or
          birth cohort over a period. They differ from morbidity (illness) and
          from case-fatality among people who already have a disease.
        </p>
      </section>

      <section id="types" className="scroll-mt-24">
        <h2>What are the types of mortality rate?</h2>
        <p>
          This tool covers crude/cause-specific rates per a chosen population
          scale, infant mortality per 1,000 live births, maternal mortality per
          100,000 live births, and proportionate mortality (% of all deaths).
        </p>
      </section>

      <section id="how" className="scroll-mt-24">
        <h2>How do I calculate the mortality rate?</h2>
        <p>
          Choose the mode, enter the matching numerator and denominator, and
          (for crude/specific) pick the per-population scale. Labels update with
          the mode so denominators stay consistent with the definition.
        </p>
      </section>
    </article>
  );
}
