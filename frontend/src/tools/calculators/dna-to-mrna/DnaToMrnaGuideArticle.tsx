const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function DnaToMrnaGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Convert a DNA template sequence to mRNA (or reverse) and translate
          complete codons into amino acids.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose DNA→mRNA or mRNA→DNA, paste the sequence, and read DNA, mRNA,
          and protein outputs. Example: ACGT → UGCA → CYS.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Pairing rules</h2>
        <div className={formulaClass}>
          DNA→mRNA: A→U, T→A, C→G, G→C
          <br />
          mRNA→DNA: U→A, A→T, G→C, C→G
        </div>
      </section>
    </article>
  );
}
