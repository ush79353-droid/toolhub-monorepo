export function DihybridCrossGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Build a 4×4 Punnett square for two independent genes (A/a and B/b)
          and list genotype percentages.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose each parent&apos;s Trait 1 and Trait 2 genotypes. Results update
          the square and probability list. Expand Phenotype and Genotype for
          dominant/recessive phenotype groupings.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How it works</h2>
        <p className="mt-3 text-muted-foreground">
          Each parent forms gametes from allele pairs; offspring genotypes are
          the 16 combinations. Percents = cell count ÷ 16 × 100.
        </p>
      </section>
    </article>
  );
}
