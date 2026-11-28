export function SapsIiGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="how" className="scroll-mt-24">
        <h2>How SAPS II works</h2>
        <p>
          SAPS II sums points from age, worst first-day vitals and labs, chronic
          disease, and admission type (Le Gall et al., JAMA 1993). Oxygenation
          points apply only with mechanical ventilation or CPAP.
        </p>
      </section>
      <section id="mortality" className="scroll-mt-24">
        <h2>Mortality risk interpretation</h2>
        <p>
          Estimated hospital mortality uses the published logistic transform of
          the total score. Treat it as an educational severity index, not an
          individual prognosis.
        </p>
      </section>
    </article>
  );
}
