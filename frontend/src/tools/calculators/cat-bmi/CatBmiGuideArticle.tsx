const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function CatBmiGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate feline body mass index (FBMI) from rib-cage circumference and
          lower-back-leg length. Screening aid only — not a veterinary
          diagnosis.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to measure</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Have the cat stand with its head upright.</li>
          <li>
            Measure rib-cage circumference near the 9th rib (by the front legs).
          </li>
          <li>Measure lower back leg from knee to ankle.</li>
          <li>Enter both lengths (cm default; inches also supported).</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FBMI formula</h2>
        <div className={formulaClass}>
          FBMI = ((rib_cm / 0.7062) − leg_cm) / 0.9156 − leg_cm
        </div>
        <div className={calloutClass}>
          Example: rib 14 in + leg 2 in → FBMI ≈ 44.4 (obese on the Omni chart).
        </div>
        <div className={warnClass}>
          Always consult a veterinarian before changing diet or exercise for an
          overweight cat.
        </div>
      </section>
    </article>
  );
}
