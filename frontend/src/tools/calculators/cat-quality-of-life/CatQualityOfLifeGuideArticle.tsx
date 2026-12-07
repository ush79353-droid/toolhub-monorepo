const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function CatQualityOfLifeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          The Villalobos HHHHHMM scale rates hurt, hunger, hydration, hygiene,
          happiness, mobility, and more good days than bad — each from 1 to 10.
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to score</h2>
        <p className="mt-3 text-muted-foreground">
          Score each domain as objectively as you can. Defaults start at 10
          (excellent). Sum the seven scores for a total out of 70.
        </p>
      </section>

      <section id="bands" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Score bands</h2>
        <div className={formulaClass}>0–35 → not acceptable</div>
        <div className={formulaClass}>36–69 → acceptable</div>
        <div className={formulaClass}>70 → excellent (purrfect)</div>
        <div className={warnClass}>
          Never use this tool alone to decide hospice or euthanasia — involve a
          veterinarian.
        </div>
      </section>
    </article>
  );
}
