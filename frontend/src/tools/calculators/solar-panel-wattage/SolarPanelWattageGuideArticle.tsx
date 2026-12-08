export function SolarPanelWattageGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Estimate the solar array wattage (kW) needed to cover a share of your
          annual electricity use given peak sun hours and loss factors.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Enter kWh/year and solar hours (or choose a location), then adjust
          bill offset and environmental factor defaults as needed.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          kW = (kWh/year ÷ 365 ÷ sun-hours) × (offset% ÷ efficiency%), matching
          Omni’s solar panel wattage equation.
        </p>
      </section>
    </div>
  );
}
