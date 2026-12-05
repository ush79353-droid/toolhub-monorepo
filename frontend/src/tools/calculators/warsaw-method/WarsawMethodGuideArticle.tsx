export function WarsawMethodGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What is the Warsaw method?
        </h2>
        <p className="text-muted-foreground">
          The Warsaw School approach estimates additional insulin for fat and
          protein using fat-protein units (FPUs) and dual-wave (extended) pump
          boluses. This tool reproduces the published arithmetic as an
          educational estimate — not a prescription.
        </p>
      </section>
      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to calculate</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Fat kcal = fat(g) × 9; protein kcal = protein(g) × 4.</li>
          <li>Carb equivalent (g) = total kcal ÷ 10; FPU = total kcal ÷ 100.</li>
          <li>Insulin estimate (U) = carb equivalent ÷ IC ratio.</li>
          <li>Extended bolus duration from the sourced 1–4 FPU table.</li>
        </ol>
        <p className="text-xs text-muted-foreground">
          Sources: Pańkowska et al., Pediatric Diabetes 2009; Warsaw School
          materials; Omni Warsaw Method calculator.
        </p>
      </section>
      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">See the FAQ list below.</p>
      </section>
    </div>
  );
}
