const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function FcrGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Calculate feed conversion ratio for meat, milk, or eggs, plus optional
          feed-cost and economic/technical FCR.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter total feed and product-type inputs. Optionally add bought feed
          cost fields and expand economic/technical sections.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FCR</h2>
        <div className={formulaClass}>
          FCR_meat = total_feed / (final − initial)
        </div>
      </section>
    </article>
  );
}
