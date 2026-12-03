import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SC_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function ShowerCostGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Shower Cost Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates shower water volume,
        supply/wastewater charges, idealized heating energy, and household spend
        from habits and tariffs you enter.
      </p>

      <h2 id="how-much-water" className={h2}>
        How Much Water Does a Shower Use?
      </h2>
      <pre className={pre}>{`V (L) = flow (L/min) × duration (min)
Example: 8 × 10 = 80 L`}</pre>

      <h2 id="how-much-cost" className={h2}>
        How Much Does a Shower Cost?
      </h2>
      <pre className={pre}>{`C = water + wastewater + heating energy cost`}</pre>

      <h2 id="duration" className={h2}>
        Average Shower Duration
      </h2>
      <p className={p}>
        Habits vary. Use your typical minutes (or seconds/hours) rather than a
        universal “average.”
      </p>

      <h2 id="flow" className={h2}>
        How Shower Flow Rate Works
      </h2>
      <p className={p}>
        Flow is volume per time. Higher L/min at the same duration means more
        liters and usually more heat.
      </p>

      <h2 id="heads" className={h2}>
        Standard vs. Water-Saving Showerheads
      </h2>
      <p className={p}>
        Presets (~6 / 8 / 15 L/min) are illustrative. Measure your fixture for
        better accuracy.
      </p>

      <h2 id="water-formula" className={h2}>
        Water Consumption Formula
      </h2>
      <pre className={pre}>{`Daily household L = V × people × showers_per_person_per_day`}</pre>

      <h2 id="heat-formula" className={h2}>
        Shower Heating Energy Formula
      </h2>
      <pre className={pre}>{`E_thermal (kWh) = V_L × 4.186 × max(0, T_shower − T_inlet) / 3600
E_purchased = E_thermal / η   (or / COP for heat pumps)
Assumes ≈1 kg/L`}</pre>

      <h2 id="hot-water" className={h2}>
        How Hot Water Heating Works
      </h2>
      <p className={p}>
        This model heats the full shower volume from inlet to set temperature.
        Real systems mix, lose heat in pipes, and may keep tanks warm.
      </p>

      <h2 id="electric-gas" className={h2}>
        Electric vs. Gas Water Heating
      </h2>
      <p className={p}>
        Enter each fuel as a $/kWh-equivalent price plus efficiency (or COP).
        The cheaper option depends on your rates—not a fixed ranking.
      </p>

      <h2 id="supply" className={h2}>
        Water Supply Costs
      </h2>
      <p className={p}>
        Volumetric supply = volume × price. Convert $/m³ or $/gal into a per-liter
        rate internally.
      </p>

      <h2 id="wastewater" className={h2}>
        Wastewater Charges
      </h2>
      <p className={p}>
        Optional second volumetric charge often billed on water volume. Disable
        it if your bill does not include wastewater this way.
      </p>

      <h2 id="tariffs" className={h2}>
        How Utility Tariffs Affect Shower Expenses
      </h2>
      <p className={p}>
        Tiered or fixed charges are not modeled by default—use constant
        volumetric rates or adjust prices yourself.
      </p>

      <h2 id="daily" className={h2}>
        How to Estimate Daily Shower Costs
      </h2>
      <pre className={pre}>{`C_daily = C_per_shower × people × showers_per_person_per_day`}</pre>

      <h2 id="monthly" className={h2}>
        How to Calculate Monthly Shower Costs
      </h2>
      <pre className={pre}>{`C_month ≈ C_daily × (365.2425 / 12)   // average month`}</pre>

      <h2 id="annual" className={h2}>
        How to Calculate Annual Shower Costs
      </h2>
      <pre className={pre}>{`C_year ≈ C_daily × 365.2425`}</pre>

      <h2 id="measure-flow" className={h2}>
        How to Measure Shower Flow Rate
      </h2>
      <p className={p}>
        Time filling a known container: L/min = liters ÷ minutes. Convert gallons
        if needed.
      </p>

      <h2 id="L-gal" className={h2}>
        Liters vs. Gallons
      </h2>
      <pre className={pre}>{`1 US gallon = 3.785411784 L
1 m³ = 1000 L`}</pre>

      <h2 id="duration-effect" className={h2}>
        How Shower Duration Affects Water Usage
      </h2>
      <p className={p}>
        At fixed flow, volume scales linearly with time. The duration table shows
        3–30 minute examples for your current flow.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Shower Water Consumption
      </h2>
      <p className={p}>
        Shorten showers, lower flow, and avoid leaving water running—then check
        the comparison scenario for estimated savings.
      </p>

      <h2 id="low-flow" className={h2}>
        How Water-Saving Showerheads Work
      </h2>
      <p className={p}>
        They restrict or aerate flow. Comfort and actual L/min vary by model and
        pressure.
      </p>

      <h2 id="efficiency" className={h2}>
        Hot Water Energy Efficiency
      </h2>
      <p className={p}>
        Lower η or COP means more purchased energy for the same thermal need.
        Heat pumps use COP instead of percent efficiency.
      </p>

      <h2 id="household-ex" className={h2}>
        Household Shower Cost Examples
      </h2>
      <pre className={pre}>{`4 people × 1 shower/day × 80 L = 320 L/day
Scale by your per-shower cost for household spend`}</pre>

      <h2 id="calc-ex" className={h2}>
        Shower Cost Calculation Examples
      </h2>
      <pre className={pre}>{`80 L at $2.50/m³ → $0.20 supply
+ wastewater + heating from ΔT and $/kWh`}</pre>

      <h2 id="mistakes" className={h2}>
        Common Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing gallons and liters, forgetting wastewater, assuming 100% heater
        efficiency, and treating illustrative tariffs as your bill.
      </p>

      <h2 id="conservation" className={h2}>
        Water Conservation Benefits
      </h2>
      <p className={p}>
        Less volume can cut both volumetric charges and heating energy under this
        model—without guaranteeing equal comfort.
      </p>

      <h2 id="estimates" className={h2}>
        Understanding Shower Cost Estimates
      </h2>
      <p className={p}>
        Results are constant-rate planning figures using average-year day counts
        for monthly/annual averages.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of the Calculator
      </h2>
      <p className={p}>
        No tank standby, no plumbing heat loss, no tiered tariffs, and no
        guarantee of fixture performance. Enter measured flow and real prices.
      </p>

      <h2 id="sc-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...SC_FAQS]} />
      </div>
    </article>
  );
}
