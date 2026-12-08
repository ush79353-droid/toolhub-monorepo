const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function CatMetacamGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate first-day injectable and follow-on oral Metacam (meloxicam)
          amounts for cats by weight and indication. Educational only.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight (kg) and choose indication. Review day-1 mg/mL volume and
          later oral drops — always confirm with a veterinarian.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          day1_mg = weight_kg × indication_mg_per_kg
          <br />
          volume_mL = day1_mg / 2
          <br />
          later_mg = weight_kg × 0.05 · drops = later_mg × 60
        </div>
      </section>
    </article>
  );
}
