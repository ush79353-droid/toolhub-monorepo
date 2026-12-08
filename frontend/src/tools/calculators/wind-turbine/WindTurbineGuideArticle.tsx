export function WindTurbineGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Estimate available wind power, after-loss output, RPM, torque, and
          optional PKR revenue for HAWT or VAWT turbines.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Choose turbine type, enter geometry and wind speed, then adjust
          efficiency and loss percentages. Optionally set a tariff for hourly
          revenue.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          P_wind = ½ ρ A v³. Real efficiency multiplies (1 − each loss) by
          turbine efficiency. Torque uses P / ω from TSR-based RPM.
        </p>
      </section>
    </div>
  );
}
