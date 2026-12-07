const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function CephalexinForDogsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a teaching cephalexin amount for dogs at 15 mg/kg per dose
          (NOAH/Omni) and convert to tablet or liquid units. Veterinarian
          direction is required.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight, choose a drug strength, and read mg per dose, daily mg
          (×2), and approximate tablets or mL. Partial tablets are not
          automatically safe to split.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Dose math</h2>
        <div className={formulaClass}>
          single_dose_mg = 15 × weight_kg
          <br />
          daily_mg = single_dose_mg × 2
          <br />
          tablets ≈ single_dose_mg ÷ tablet_strength_mg
        </div>
      </section>
    </article>
  );
}
