export function PassiveHouseSavingsGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Compare construction and annual heating costs for a regular house, a
          highly energy-efficient house, and a passive house using your floor
          area and PKR gas price.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Enter size, gas price, and regular construction cost per m². Adjust
          additional investment % for efficient and passive builds. Expand
          further attributes to change energy demand or gas-to-kWh conversion.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Building cost = cost/m² × size (efficient/passive scale the regular
          total by 1 + extra %). Heating uses energy demand × size, converts to
          gas with kWh/m³, then multiplies by PKR/m³. Payback = extra build cost
          ÷ annual heating savings.
        </p>
      </section>
    </div>
  );
}
