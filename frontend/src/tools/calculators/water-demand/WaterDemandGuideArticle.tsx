export function WaterDemandGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Estimate average, maximum-day, and peak water demand from population
          and per-capita use using Omni’s planning factors.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Enter population and L/day per person (default 225). Optionally expand
          additional parameters to change allowance, max-day, and peak-hour
          ratios.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Average = per-capita × population × allowance. Maximum = max-day ratio
          × average. Peak L/s = (peak-hour ratio × average) ÷ 86,400.
        </p>
      </section>
    </div>
  );
}
