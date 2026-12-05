export function EpworthGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What Is the Epworth Sleepiness Scale?
        </h2>
        <p className="text-muted-foreground">
          The adult Epworth Sleepiness Scale (ESS), developed by Dr Murray Johns,
          estimates average daytime sleep propensity from eight everyday
          situations. Each situation is scored 0–3 for chance of dozing; the
          total ranges from 0 to 24. This page is an educational screening aid
          only — not a diagnosis of sleep apnea, narcolepsy, or any other
          condition.
        </p>
      </section>

      <section id="scoring" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Scoring</h2>
        <p className="text-muted-foreground">
          Never = 0, Slight = 1, Moderate = 2, High = 3. The ESS total is the
          sum of all eight answers. Missing items make the form invalid — scores
          are not interpolated. Commercial use of the official questionnaire may
          require a license from the instrument owner; see{' '}
          <a
            className="text-primary underline-offset-2 hover:underline"
            href="https://epworthsleepinessscale.com/"
            rel="noopener noreferrer"
            target="_blank"
          >
            epworthsleepinessscale.com
          </a>{' '}
          and CDC/NIOSH educational materials.
        </p>
      </section>

      <section id="interpretation" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Interpretation Bands
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>0–5: Lower normal daytime sleepiness</li>
          <li>6–10: Higher normal daytime sleepiness</li>
          <li>11–12: Mild excessive daytime sleepiness</li>
          <li>13–15: Moderate excessive daytime sleepiness</li>
          <li>16–24: Severe excessive daytime sleepiness</li>
        </ul>
        <p className="text-muted-foreground">
          Bands are educational context only. Persistent sleepiness deserves
          clinical evaluation regardless of score.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Rate each of the eight situations from Never to High.</li>
          <li>Leave no item on Select — the total needs a complete form.</li>
          <li>Read the educational band under the total score.</li>
          <li>Use Reload calculator to start again.</li>
        </ol>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          Common questions about normal ranges and the adult vs pediatric
          instrument are listed in the FAQ section below the calculator.
        </p>
      </section>
    </div>
  );
}
