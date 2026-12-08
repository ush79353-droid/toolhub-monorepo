const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function HardyWeinbergEquilibriumGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Compute Hardy–Weinberg genotype frequencies for 2–5 alleles, or
          estimate carrier frequency from recessive disease occurrence.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose genotype or carrier mode. For genotypes, enter allele
          frequencies that sum to 1. For carriers, enter disease as 1 in N.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          P(AᵢAᵢ)=pᵢ²; P(AᵢAⱼ)=2pᵢpⱼ; carriers=2pq with q=√f
        </div>
      </section>
    </article>
  );
}
