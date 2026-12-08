export function TreeBenefitsGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Estimate carbon, oxygen, stormwater, and related benefits from planting
          or retaining trees by type, trunk size, count, and years.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Choose tree type and circumference class (or custom cm), enter the
          number of trees and time period, then read the benefit totals.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Diameter = circumference ÷ π. Biomass uses Omni’s species allometry.
          Carbon = 0.5 × biomass × trees × years; oxygen = carbon × 32/12.
        </p>
      </section>
    </div>
  );
}
