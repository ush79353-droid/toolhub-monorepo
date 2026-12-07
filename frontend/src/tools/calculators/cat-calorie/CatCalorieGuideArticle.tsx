const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function CatCalorieGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate daily maintenance calories from body weight and a life-stage
          coefficient (neutered adult, kitten, weight loss/gain, and more).
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter weight in kilograms (leave blank until known).</li>
          <li>Choose the matching condition (default: Neutered adult).</li>
          <li>Read resting and maintenance energy in kcal/day.</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Energy math</h2>
        <div className={formulaClass}>RER = 70 × weight_kg^0.75</div>
        <div className={formulaClass}>MER = RER × coefficient</div>
        <div className={calloutClass}>
          Example: 5 kg neutered adult → RER ≈ 234 kcal → MER ≈ 374 kcal (×1.6).
        </div>
        <div className={warnClass}>
          Illness, pregnancy, and lactation change needs — ask a veterinarian
          before major diet changes.
        </div>
      </section>
    </article>
  );
}
