const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DogMetacamGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate educational Metacam (meloxicam) day-1 and maintenance amounts
          from dog weight for oral solution or chewable tablets.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight in kg, choose Solution or Tablets, and for solution pick
          0.5 or 1.5 mg/mL strength.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Dosing</h2>
        <div className={formulaClass}>
          day1_mg = 0.2 × kg; maintain_mg = 0.1 × kg; mL = mg ÷ strength
        </div>
      </section>
    </article>
  );
}
