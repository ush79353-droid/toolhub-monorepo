const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function MlvssGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate mixed liquor volatile suspended solids (MLVSS) from lab
          filtration/ash data or an industrial F/M and aeration-tank layout.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Choose Laboratory or Industrial. Enter sample masses/volumes or COD,
          flow, F/M, and basin dimensions.
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          MLSS = (filter+residue − filter) / V
          <br />
          FS = (crucible+ash − crucible) / V
          <br />
          MLVSS_mg/L = (MLSS − FS) × 1000
        </div>
      </section>
    </article>
  );
}
