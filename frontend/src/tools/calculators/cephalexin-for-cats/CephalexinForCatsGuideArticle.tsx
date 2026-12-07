const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function CephalexinForCatsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a teaching cephalexin amount from body weight and a mg/kg dose
          base (default 15 mg/kg). Convert to liquid mL or tablet fractions for
          the selected strength. Always follow a veterinarian.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight (kg or lb), keep or change the dose base, and pick a drug
          type. Results show mg per dose, mg/day (×2), and medicine volume or
          units.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Dose math</h2>
        <div className={formulaClass}>
          amount_per_dose = weight_kg × dose_base_mg/kg
          <br />
          daily = amount_per_dose × 2
          <br />
          liquid_mL = amount_per_dose ÷ (strength_mg / 5 mL)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Common teaching single-dose range ≈ 15–35 mg/kg (Omni / MSD Manual).
        </p>
      </section>
    </article>
  );
}
