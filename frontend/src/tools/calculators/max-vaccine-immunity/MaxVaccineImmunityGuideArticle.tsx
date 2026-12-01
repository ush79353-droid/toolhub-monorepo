export function MaxVaccineImmunityGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="types" className="scroll-mt-24">
        <h2>Types of vaccines</h2>
        <p>
          This archival calculator covers historical primary-series brands:
          Pfizer–BioNTech, Moderna, AstraZeneca, Janssen (J&amp;J), Sputnik V,
          and Sinopharm. Schedules and labeling follow 2020–2021 educational
          summaries, not current booster policy.
        </p>
      </section>

      <section id="calendars" className="scroll-mt-24">
        <h2>Post-vaccination immunity calendars</h2>
        <p>
          On-schedule intervals: Pfizer/Sputnik/Sinopharm 21 days, Moderna 28
          days. Janssen is one dose. AstraZeneca historically allowed 4–12 weeks
          between doses, so the actual second-dose date is required. Estimated
          maximum immunity is 14 days after the final dose (CDC archival
          fully-vaccinated framing).
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24">
        <h2>How to use the post-vaccine immunity calculator?</h2>
        <p>
          Choose the brand, enter the first-dose date, and confirm whether the
          second dose followed the published interval (or enter the actual
          second-dose date). The result is an estimated date — not a guarantee
          of immunity.
        </p>
      </section>
    </article>
  );
}
