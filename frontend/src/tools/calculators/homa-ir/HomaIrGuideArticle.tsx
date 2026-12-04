export function HomaIrGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What Is HOMA-IR?
        </h2>
        <p className="text-muted-foreground">
          The homeostasis model assessment of insulin resistance (HOMA-IR)
          estimates insulin resistance from fasting glucose and fasting insulin
          (Matthews et al., 1985). Educational use only.
        </p>
      </section>

      <section id="quicki" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">QUICKI</h2>
        <p className="text-muted-foreground">
          QUICKI = 1 / (log₁₀ fasting insulin + log₁₀ fasting glucose in
          mg/dL). Higher QUICKI generally indicates greater insulin sensitivity.
          Population cutoffs vary — not shown as a diagnosis here.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter fasting glucose (mg/dL or mmol/L).</li>
          <li>Enter fasting insulin in mU/L (≡ µU/mL).</li>
          <li>Read HOMA-IR and QUICKI.</li>
          <li>Reload calculator to clear fields.</li>
        </ol>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          Formula and interpretation limits are covered in the FAQ below.
        </p>
      </section>
    </div>
  );
}
