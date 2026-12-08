const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function LawnMowingCostGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate lawn mowing cost (per area or per hour) or mower efficiency
          and time from speed, width, and area.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose Lawn mowing cost or Mower efficiency and time. Enter prices in
          PKR and areas in m², ha, or acres.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          cost = price_per_area × area
          <br />
          OR cost = price_per_hour × hours
          <br />
          efficiency = speed × width × (margin/100)
          <br />
          time = area / efficiency
        </div>
      </section>
    </article>
  );
}
