const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function WaterSolubleFertilizerGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Convert fertilizer labels to elemental nutrients and estimate how much
          product to dissolve for a target ppm.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Pick a preset or enter a custom label, choose N-P-K or elemental mode,
          then optionally set a desired element, ppm, and tank volume.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          P = P₂O₅ / 2.29133; K = K₂O / 1.2046; rate = (ppm / %) × 100 mg/L
        </div>
      </section>
    </article>
  );
}
