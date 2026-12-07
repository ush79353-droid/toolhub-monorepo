const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DogRaisinToxicityGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a toxic raisin mass from dog weight and convert it to an
          approximate number of small, standard, or jumbo raisins.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight in kg and choose raisin size (default Standard). Results
          show toxic grams and approximate raisin count.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Threshold</h2>
        <div className={formulaClass}>
          toxic_kg = 0.0028 × weight_kg; count = size_factor × toxic_kg × 1000
        </div>
      </section>
    </article>
  );
}
