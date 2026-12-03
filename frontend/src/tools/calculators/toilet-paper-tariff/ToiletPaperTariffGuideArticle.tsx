export function ToiletPaperTariffGuideArticle() {
  return (
    <article className="prose-tool space-y-6 text-sm leading-relaxed text-accent">
      <section id="what-is">
        <h2 className="text-lg font-semibold text-accent">
          What Is a Toilet Paper Tariff Calculator?
        </h2>
        <p>
          An Omega Calculators planner that estimates household rolls and packs,
          then models how an ad valorem duty on a customs value—and a
          pass-through assumption—could change pack and household costs. It is
          not customs brokerage advice.
        </p>
      </section>

      <section id="how-works">
        <h2 className="text-lg font-semibold text-accent">
          How the Toilet Paper Tariff Calculator Works
        </h2>
        <p>
          First normalize usage to sheets/day. Convert to whole rolls and packs.
          Optionally compute duty = customs value × rate, consumer Δ = duty ×
          pass-through, then modeled pack price and totals.
        </p>
      </section>

      <section id="household-need">
        <h2 className="text-lg font-semibold text-accent">
          How Much Toilet Paper Does a Household Need?
        </h2>
        <p>
          People × sheets/person/day × days. Presets (1/2/4 reference rolls per
          person per 30 days on a 200-sheet roll) are planning estimates.
        </p>
      </section>

      <section id="one-person">
        <h2 className="text-lg font-semibold text-accent">
          How Many Rolls Does One Person Use?
        </h2>
        <p>
          About 6.7, 13.3, or 26.7 sheets/day under low/average/high presets.
          Larger retail rolls reduce physical rolls for the same sheet demand.
        </p>
      </section>

      <section id="consumption">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Toilet Paper Consumption
        </h2>
        <p>
          Keep intermediate sheet math unrounded. Round only purchasing rolls
          and packs upward.
        </p>
      </section>

      <section id="packs">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Packs Required
        </h2>
        <p>
          Packs = ceil(rolls ÷ rolls per pack). Extra sheets after buying whole
          packs are leftovers, not “free” unused demand.
        </p>
      </section>

      <section id="what-tariff">
        <h2 className="text-lg font-semibold text-accent">
          What Is an Import Tariff?
        </h2>
        <p>
          A government charge on imported goods, often an ad valorem percentage
          of customs value. Rates depend on classification, origin, and date.
        </p>
      </section>

      <section id="how-tariffs">
        <h2 className="text-lg font-semibold text-accent">
          How Import Tariffs Work
        </h2>
        <p>
          Importers file entries and pay assessed duties. Downstream retail
          pricing is a separate commercial decision.
        </p>
      </section>

      <section id="customs-value">
        <h2 className="text-lg font-semibold text-accent">
          What Is Customs Value?
        </h2>
        <p>
          The dutiable basis under valuation rules. Do not assume it equals the
          supermarket shelf price unless you intentionally select a proxy model.
        </p>
      </section>

      <section id="ad-valorem">
        <h2 className="text-lg font-semibold text-accent">
          What Is an Ad Valorem Tariff?
        </h2>
        <p>
          Duty = value × rate. Example: $100 customs value at 10% → $10 duty.
        </p>
      </section>

      <section id="pass-through">
        <h2 className="text-lg font-semibold text-accent">
          What Is Tariff Pass-Through?
        </h2>
        <p>
          The fraction of duty assumed to appear in consumer price. 0% means
          fully absorbed in the scenario; 100% means the full duty is added.
        </p>
      </section>

      <section id="retail-impact">
        <h2 className="text-lg font-semibold text-accent">
          How Tariffs Can Affect Retail Prices
        </h2>
        <p>
          Higher import cost can pressure margins. Competition, contracts, and
          FX can mute or amplify shelf changes.
        </p>
      </section>

      <section id="not-equal">
        <h2 className="text-lg font-semibold text-accent">
          Why a Tariff Does Not Always Equal a Retail Price Increase
        </h2>
        <p>
          Duty is not automatically a one-for-one shelf markup. Always show duty
          and modeled consumer increase as separate lines.
        </p>
      </section>

      <section id="us-ca">
        <h2 className="text-lg font-semibold text-accent">
          US and Canadian Toilet Paper Price Differences
        </h2>
        <p>
          Compare on price per 100 sheets after converting CAD with a
          user-supplied CAD-per-USD rate. No live FX is fetched.
        </p>
      </section>

      <section id="domestic-imported">
        <h2 className="text-lg font-semibold text-accent">
          Domestic vs. Imported Toilet Paper
        </h2>
        <p>
          Optional comparison uses your domestic pack specs versus the modeled
          post-tariff import pack for the same sheet demand.
        </p>
      </section>

      <section id="compare-products">
        <h2 className="text-lg font-semibold text-accent">
          How to Compare Toilet Paper Products
        </h2>
        <p>
          Prefer per-100-sheet metrics when roll counts differ. Ply and sheet
          area still matter beyond price.
        </p>
      </section>

      <section id="per-roll-sheet">
        <h2 className="text-lg font-semibold text-accent">
          Price Per Roll vs. Price Per Sheet
        </h2>
        <p>
          Per-roll prices hide sheet-count differences. Normalize before calling
          one product cheaper.
        </p>
      </section>

      <section id="costs">
        <h2 className="text-lg font-semibold text-accent">
          How to Calculate Toilet Paper Costs
        </h2>
        <p>
          Purchase cost uses whole packs × pack price. Consumption cost uses
          sheets × cost per sheet and can differ from checkout totals.
        </p>
      </section>

      <section id="before">
        <h2 className="text-lg font-semibold text-accent">
          Household Expense Before Tariffs
        </h2>
        <p>
          Packs required × baseline pack price (no duty impact applied).
        </p>
      </section>

      <section id="after">
        <h2 className="text-lg font-semibold text-accent">
          Household Expense After Tariffs
        </h2>
        <p>
          Packs × modeled adjusted pack price. Additional cost = after − before.
        </p>
      </section>

      <section id="monthly">
        <h2 className="text-lg font-semibold text-accent">
          Calculating Monthly Toilet Paper Expenses
        </h2>
        <p>
          Monthly sheets (30-day) × cost per sheet before and after the modeled
          price change.
        </p>
      </section>

      <section id="annual">
        <h2 className="text-lg font-semibold text-accent">
          Calculating Annual Toilet Paper Expenses
        </h2>
        <p>
          Yearly sheets (365-day) × cost per sheet. Distinguish from packing
          purchases for a short trip.
        </p>
      </section>

      <section id="fx">
        <h2 className="text-lg font-semibold text-accent">
          How Exchange Rates Affect Import Costs
        </h2>
        <p>
          Cross-border pack comparisons need an explicit FX input. A wrong rate
          reverses which side looks cheaper.
        </p>
      </section>

      <section id="import-prices">
        <h2 className="text-lg font-semibold text-accent">
          Why Import Prices May Change
        </h2>
        <p>
          Duties, freight, FX, and wholesale contracts all move landed cost
          independently of domestic retail promotions.
        </p>
      </section>

      <section id="supply-chains">
        <h2 className="text-lg font-semibold text-accent">
          How Supply Chains Influence Retail Prices
        </h2>
        <p>
          Multiple markups sit between customs entry and shelf. Pass-through
          scenarios approximate that chain with one percentage.
        </p>
      </section>

      <section id="scenarios">
        <h2 className="text-lg font-semibold text-accent">
          How to Compare Tariff Scenarios
        </h2>
        <p>
          Hypothetical 0–25% rate tables and pass-through ladders show
          sensitivity. They are not current legal rates.
        </p>
      </section>

      <section id="savings">
        <h2 className="text-lg font-semibold text-accent">
          How to Estimate Household Savings
        </h2>
        <p>
          Difference between option totals for the same sheet need. Negative
          differences are labeled as extra expense.
        </p>
      </section>

      <section id="reduce">
        <h2 className="text-lg font-semibold text-accent">
          How to Reduce Toilet Paper Expenses
        </h2>
        <p>
          Measure use, buy closer to need, and compare per-sheet options after
          any modeled duty impact.
        </p>
      </section>

      <section id="bulk">
        <h2 className="text-lg font-semibold text-accent">
          Buying in Bulk vs. Smaller Packs
        </h2>
        <p>
          Check per-100-sheet price and storage waste risk—not just pack sticker
          price.
        </p>
      </section>

      <section id="mistakes">
        <h2 className="text-lg font-semibold text-accent">
          Common Tariff Calculation Mistakes
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Treating shelf price as customs value without labeling a proxy.</li>
          <li>Assuming 100% pass-through by default.</li>
          <li>Hardcoding “current” tariff rates without sources and dates.</li>
          <li>Comparing packs without normalizing sheets.</li>
          <li>Mixing purchase totals with sheet-based monthly costs.</li>
        </ul>
      </section>

      <section id="limits">
        <h2 className="text-lg font-semibold text-accent">
          Limitations of Tariff Cost Models
        </h2>
        <p>
          No HS classification, exemptions, anti-dumping, or broker fees beyond
          what you enter. Scenario outputs are educational sensitivity checks.
        </p>
      </section>
    </article>
  );
}
