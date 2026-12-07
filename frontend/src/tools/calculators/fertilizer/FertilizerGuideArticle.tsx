const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function FertilizerGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Size lawn or crop fertilizer from the bag N-P-K label and a target
          nitrogen rate, then see incidental P₂O₅ and K₂O applied.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter lawn area, bag N-P-K percents, and desired N rate (kg/ha).
          Optionally add bag weight to estimate how many bags to buy.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          rate = N_rate / (N% / 100); kg = rate × area_m² / 10 000
        </div>
      </section>
    </article>
  );
}
