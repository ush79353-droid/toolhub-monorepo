export function PlasticFootprintGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Enter how often you use common plastic items to estimate your annual
          plastic mass and a 75-year lifetime total.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Fill kitchen, bathroom, and disposable counts using the labeled
          frequencies (per week, month, half-year, or year). Add other plastics
          as kg/year if needed.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Frequencies convert to per-day rates, multiply by Omni item grams,
          then scale by 365.25 for kg/year. Lifetime kg = annual kg × 75.
        </p>
      </section>
    </div>
  );
}
