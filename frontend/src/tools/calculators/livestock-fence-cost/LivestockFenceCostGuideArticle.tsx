const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function LivestockFenceCostGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate posts, wire rolls, staples/clips, optional labor, and total
          construction cost for livestock fencing (woven, barbed, high-tensile,
          polywire, or custom).
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose fence type and post material, enter length, height, and
          spacing, then fill unit prices. Optional barbed runs, electric
          hardware, and labor appear when selected.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          posts = floor(L / S) + 1
          <br />
          woven_rolls = ceil(L / roll_length)
          <br />
          staples = posts × (floor(height_ft × 12 / staple_in) + 1)
        </div>
      </section>
    </article>
  );
}
