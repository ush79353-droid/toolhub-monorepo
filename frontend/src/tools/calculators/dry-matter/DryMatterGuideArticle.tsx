const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DryMatterGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Convert guaranteed-analysis as-fed nutrient percents to dry-matter
          basis, optionally comparing two products.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose check one product or compare two. Enter protein, fat, fiber, and
          moisture percents; others is computed to reach 100%.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Conversion</h2>
        <div className={formulaClass}>
          DM% = asFed% × 100 / (100 − moisture%)
        </div>
      </section>
    </article>
  );
}
