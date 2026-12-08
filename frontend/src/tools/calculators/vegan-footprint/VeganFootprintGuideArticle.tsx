export function VeganFootprintGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Enter how many days you have been vegan to see Omni’s illustrative
          avoided animal lives, CO₂, forest area, grain, and water.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Type the number of vegan days. Results scale linearly from Omni’s
          per-day factors, converted to kg, m², and liters.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Each day multiplies Omni’s factors (1 animal life, 1,100 gal water, 40
          lb grain, 30 ft² forest, 20 lb CO₂), then converts to metric for
          display.
        </p>
      </section>
    </div>
  );
}
