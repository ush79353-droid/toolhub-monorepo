const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function TreeDiameterGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Convert breast-height circumference to diameter for single- and
          multi-stemmed trees, with optional bark correction.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter a single circumference, or up to six stem circumferences (leave
          unused stems at 0). Expand bark details to subtract bark thickness.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          d = c / π
          <br />
          DUB = d − 2t
          <br />
          d_multi = √(d₁² + … + d₆²)
        </div>
      </section>
    </article>
  );
}
