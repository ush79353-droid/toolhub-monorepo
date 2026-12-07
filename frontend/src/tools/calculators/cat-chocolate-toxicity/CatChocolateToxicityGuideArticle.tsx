const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const warnClass =
  'mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-950';

export function CatChocolateToxicityGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate total methylxanthines (theobromine + caffeine) from chocolate
          type and amount eaten, then dose per kilogram of body weight.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your cat&apos;s weight in kilograms.</li>
          <li>Select chocolate type (default: milk chocolate).</li>
          <li>Enter grams eaten and read dose, total mg, and prognosis text.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Dose math</h2>
        <div className={formulaClass}>
          total mg = concentration (mg/g) × grams eaten
        </div>
        <div className={formulaClass}>
          dose (mg/kg) = total mg ÷ weight (kg)
        </div>
        <div className={warnClass}>
          Omni educational bands: &lt;15.01 mg/kg low; then GI signs,
          tachyarrhythmia, seizures, and potentially lethal ranges. Call a vet
          for any ingestion.
        </div>
      </section>
    </article>
  );
}
