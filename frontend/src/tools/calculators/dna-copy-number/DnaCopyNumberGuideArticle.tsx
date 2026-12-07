const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DnaCopyNumberGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Convert a measured DNA or RNA concentration into copies per microliter
          using template length and average base weight.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Enter concentration (ng/µL) and length (bp), pick dsDNA/ssDNA/ssRNA,
          then optionally open PCR cycles for ideal 2ⁿ growth.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          copies/µL = (C × N_A) / (L × 1e9 × w)
          <br />
          after n PCR cycles: N × 2^n
        </div>
      </section>
    </article>
  );
}
