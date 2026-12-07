const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DogQualityOfLifeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Score six everyday comfort factors to estimate a simple quality-of-life
          total for discussion with a veterinarian.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Select one option in each group. The total (0–12) and band appear when
          all factors are answered.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Scoring</h2>
        <div className={formulaClass}>
          total = sum(domain scores 0–2); bands ≤5 / 6–8 / 9–12
        </div>
      </section>
    </article>
  );
}
