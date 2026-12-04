export function PediatricEpworthGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What Is ESS-CHAD?
        </h2>
        <p className="text-muted-foreground">
          The Epworth Sleepiness Scale for Children and Adolescents (ESS-CHAD)
          estimates daytime sleep propensity from eight everyday situations
          suited to young people. Educational screening only — not a diagnosis.
        </p>
      </section>

      <section id="scoring" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Scoring</h2>
        <p className="text-muted-foreground">
          Never = 0, Slight = 1, Moderate = 2, High = 3. Total = sum of eight
          items (0–24). Missing items invalidate the score. Commercial
          redistribution of ESS-CHAD may require a license from the instrument
          owner.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Rate each of the eight pediatric situations.</li>
          <li>Leave no item on Select.</li>
          <li>Read the educational total and band.</li>
          <li>Reload calculator to start again.</li>
        </ol>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          Adult vs pediatric items and diagnosis limits are in the FAQ below.
        </p>
      </section>
    </div>
  );
}
