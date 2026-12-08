export function PlugInHybridEconomyGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Estimate real-life plug-in hybrid economy from your short and long
          trips, then compare monthly PKR energy costs with a regular gasoline
          car.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Pick a PHEV model (or Custom), enter monthly trip patterns, gas and
          electricity prices, and a regular-car L/100 km. Optionally open
          investment payback to include purchase costs and incentives.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Battery miles = short-trip miles + (long trips × electric range). Gas
          miles = total − battery. Blended MPGe uses EPA 33.7 kWh per gallon
          equivalent. Costs combine gasoline gallons and kWh at your PKR
          tariffs.
        </p>
      </section>
    </div>
  );
}
