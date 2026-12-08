const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function PottingSoilGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate potting soil volume for rectangular beds, round pots, or
          truncated-cone flower pots.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Pick a shape, enter dimensions in centimetres, set quantity, and read
          litres of soil needed.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          rectangular: L × W × D × qty
          <br />
          round: π × (d/2)² × D × qty
          <br />
          flower pot: (1/3)π D (R² + Rr + r²) × qty
        </div>
      </section>
    </article>
  );
}
