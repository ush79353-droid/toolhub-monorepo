export function ShannonDiversityIndexGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Enter species abundances to compute the Shannon diversity index H′ and
          Pielou-style evenness for your sample.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Fill Population 1–3 (add more if needed). Keep natural log checked, or
          uncheck to set a custom log base.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          pᵢ = nᵢ / Σn. H′ = −Σ pᵢ log_b(pᵢ). Evenness = H′ / log_b(S) when S &gt;
          1. Zero counts are skipped.
        </p>
      </section>
    </div>
  );
}
