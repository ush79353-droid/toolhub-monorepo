export function WindTurbineProfitGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Estimate daily wind turbine profit from generated kWh, electricity
          price, and daily turbine cost (PKR).
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Enter known daily kWh or uncheck to estimate from wind and area. Add
          tariff and daily cost to see profit.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Profit = kWh/day × PKR/kWh − PKR/day cost. Optional physics path:
          kWh/day = (½ρAv³ × efficiency × 24) / 1000.
        </p>
      </section>
    </div>
  );
}
