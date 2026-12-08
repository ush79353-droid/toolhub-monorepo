const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function TreeLeavesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate leaves on a tree from a plate sample and crown size, then
          bags or pile counts from packing density.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter plate diameter, leaf count on the plate, and crown diameter.
          Optionally fill bag or pile fields for cleanup estimates.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          leaves = LAI · n_plate · A_crown / A_plate
          <br />
          bags = (trees · leaves / ρ_squash) / V_bag
        </div>
      </section>
    </article>
  );
}
