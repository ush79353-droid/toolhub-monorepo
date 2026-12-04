export function QuickiGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">What Is QUICKI?</h2>
        <p className="text-muted-foreground">
          The quantitative insulin sensitivity check index (QUICKI) estimates
          insulin sensitivity from fasting insulin and glucose. Educational use
          only — not a diagnosis.
        </p>
      </section>
      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p className="text-muted-foreground">
          QUICKI = 1 / (log₁₀ insulin µU/mL + log₁₀ glucose mg/dL). Source: Katz
          et al. (2000) and related AJP Endo literature.
        </p>
      </section>
      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
