const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DogHarnessSizeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Cross-check dog weight and chest girth against a harness sizing chart
          to see compatible ranges.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter weight (kg) and chest girth (cm). Read the chart weight band for
          that girth and the girth band for that weight.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Chart</h2>
        <div className={formulaClass}>
          Omni piecewise chart (lb ↔ inches), converted to kg/cm for display
        </div>
      </section>
    </article>
  );
}
