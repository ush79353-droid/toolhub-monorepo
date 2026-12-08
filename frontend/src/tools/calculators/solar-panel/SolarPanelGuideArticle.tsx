export function SolarPanelGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Estimate solar array size (kW), panel count, and roof area from annual
          electricity use, peak sun hours, bill offset, and panel specs.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Enter kWh/year and solar hours (or pick a location). Keep bill offset
          and environmental factor, then set panel wattage and area. Optionally
          compare required area to your roof.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Array kW = (kWh/year ÷ 365 ÷ sun-hours) × (offset% ÷ efficiency%).
          Panels = ceil(kW × 1000 ÷ W/panel). Required area = panels × panel
          area.
        </p>
      </section>
    </div>
  );
}
