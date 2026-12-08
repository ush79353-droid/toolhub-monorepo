const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function PlantSpacingGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Plan garden grids or hedgerows: plant counts from length, width,
          border, and spacing — plus optional purchase cost.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose Garden grid (Square / Rectangular / Triangular) or Hedgerow.
          Enter bed size in metres; border and spacing in centimetres.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          n = floor((dim − 2×border) / spacing) + 1
          <br />
          square total = rows × columns
          <br />
          triangular row pitch = spacing × 0.866
        </div>
      </section>
    </article>
  );
}
