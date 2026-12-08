export function TapWaterGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Compare household drinking-water costs from the tap versus bottled
          water, and see undiscounted savings over 5–50 years.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Enter daily liters per person, household size, tap tariff (PKR/m³),
          bottle size, and bottle price. Review annual costs and long-term
          savings.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Daily tap cost = (PKR/m³ ÷ 1000) × L/day × people. Daily bottle cost =
          bottles/day × PKR/bottle × people. Annual = daily × 365.25.
        </p>
      </section>
    </div>
  );
}
