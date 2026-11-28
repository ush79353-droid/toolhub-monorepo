export function MewsScoreGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24">
        <h2>What is a MEWS score?</h2>
        <p>
          The Modified Early Warning Score aggregates bedside observations into
          a single integer to help spot deterioration. Multiple published tables
          exist; this tool implements the surgical six-parameter table that
          includes urine output.
        </p>
      </section>

      <section id="meaning" className="scroll-mt-24">
        <h2>MEWS score meaning</h2>
        <p>
          Educational charts often treat totals &lt;3 as more stable, 3–4 as
          intermediate, and ≥5 as higher concern. Local call-out rules differ —
          use your institution’s protocol.
        </p>
      </section>

      <section id="how" className="scroll-mt-24">
        <h2>How to calculate the MEWS score?</h2>
        <p>
          Score systolic BP, heart rate, temperature, respiratory rate, urine
          output category, and AVPU using Gardner-Thorpe Table 1 bands, then
          sum. Do not mix these weights with NEWS2 or Subbe’s five-variable
          table.
        </p>
      </section>
    </article>
  );
}
