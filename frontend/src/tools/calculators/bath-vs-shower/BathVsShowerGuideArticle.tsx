import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BVS_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function BathVsShowerGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Bath vs Shower Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates water volume, heating
        energy, and utility costs for baths and showers under your assumptions—so
        you can compare habits and equal-frequency substitutions.
      </p>

      <h2 id="which-more" className={h2}>
        Bath vs Shower: Which Uses More Water?
      </h2>
      <p className={p}>
        Neither wins universally. Flow × time versus fill volume decides the
        liters per event.
      </p>

      <h2 id="shower-water" className={h2}>
        How Much Water Does a Shower Use?
      </h2>
      <pre className={pre}>{`V_shower (L) = flow (L/min) × duration (min)
Example: 9.5 × 8 = 76 L`}</pre>

      <h2 id="bath-water" className={h2}>
        How Much Water Does a Bathtub Use?
      </h2>
      <pre className={pre}>{`Direct: V_bath = filled liters
Or: V_bath = usable capacity × fill% / 100
Example: 160 × 0.75 = 120 L`}</pre>

      <h2 id="flow" className={h2}>
        Understanding Shower Flow Rates
      </h2>
      <p className={p}>
        Presets (~6 / 9.5 / 15 L/min) are illustrative. Pressure, aerators, and
        valves change real flow—measure when you can.
      </p>

      <h2 id="duration" className={h2}>
        How Shower Duration Changes Consumption
      </h2>
      <p className={p}>
        Volume scales linearly with minutes at a fixed flow. Doubling time
        doubles liters.
      </p>

      <h2 id="tub-size" className={h2}>
        How Bathtub Size Affects Water Usage
      </h2>
      <p className={p}>
        Larger usable capacity enables larger fills. What matters for the
        calculator is water actually used, not the empty tub’s maximum geometry.
      </p>

      <h2 id="compare-water" className={h2}>
        Comparing Bath and Shower Water Consumption
      </h2>
      <pre className={pre}>{`ΔV = V_bath − V_shower
Positive → shower uses less per event`}</pre>

      <h2 id="heating" className={h2}>
        How Water-Heating Energy Is Calculated
      </h2>
      <pre className={pre}>{`E_thermal (kWh) = V_L × 4.186 × max(0, T_use − T_inlet) / 3600
Assumes ≈1 kg/L`}</pre>

      <h2 id="efficiency" className={h2}>
        Understanding Water Heater Efficiency
      </h2>
      <pre className={pre}>{`Electric/gas: E_purchased = E_thermal / η
Heat pump: E_electric = E_thermal / COP`}</pre>

      <h2 id="electric-gas" className={h2}>
        Electric vs. Gas Water Heating
      </h2>
      <p className={p}>
        Apply the matching tariff. Gas prices here are per fuel-energy kWh of
        input—not electricity rates.
      </p>

      <h2 id="shower-cost" className={h2}>
        How to Estimate Shower Costs
      </h2>
      <pre className={pre}>{`C_water = (V_L / 1000) × price_per_m³
C_heat = E_purchased × energy_price
C_total = C_water + C_heat`}</pre>

      <h2 id="bath-cost" className={h2}>
        How to Estimate Bath Costs
      </h2>
      <p className={p}>
        Same formulas with bath volume and bath temperature.
      </p>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly Water Usage
      </h2>
      <p className={p}>
        Weekly liters = per-event liters × events that week for each habit.
      </p>

      <h2 id="annual" className={h2}>
        How to Calculate Annual Water Usage
      </h2>
      <pre className={pre}>{`Annual ≈ weekly × 52
Monthly ≈ annual / 12`}</pre>

      <h2 id="savings" className={h2}>
        Bath vs Shower Annual Savings
      </h2>
      <p className={p}>
        Substitution savings use the same event count (bath events replaced). Do
        not treat unequal habit totals as per-use efficiency proof.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Household Water Consumption
      </h2>
      <p className={p}>
        Shorter showers, lower flow, smaller fills, fixing leaks, and mindful
        habits usually beat exotic gadgets alone.
      </p>

      <h2 id="low-flow" className={h2}>
        How Water-Saving Showerheads Work
      </h2>
      <p className={p}>
        They restrict or aerate flow. Compatibility and feel vary—check local
        codes and your water pressure.
      </p>

      <h2 id="prices" className={h2}>
        Understanding Local Water Prices
      </h2>
      <p className={p}>
        Many bills combine supply and wastewater per cubic meter. Enter the
        combined volumetric rate that applies to you.
      </p>

      <h2 id="env" className={h2}>
        The Environmental Impact of Hot Water
      </h2>
      <p className={p}>
        Heating emissions ≈ purchased energy × kg CO₂e/kWh factor. This omits
        water infrastructure and embodied impacts unless you model them
        separately.
      </p>

      <h2 id="temp" className={h2}>
        How Shower Temperature Affects Heating Costs
      </h2>
      <p className={p}>
        Every extra degree of ΔT raises thermal energy proportionally for the
        same volume.
      </p>

      <h2 id="long-shower" className={h2}>
        Why Longer Showers Can Use More Water Than Baths
      </h2>
      <p className={p}>
        Continuous flow accumulates liters quickly. A 15-minute shower at 10 L/min
        is 150 L—often above a modest bath fill.
      </p>

      <h2 id="measure-flow" className={h2}>
        How to Measure Your Actual Shower Flow Rate
      </h2>
      <pre className={pre}>{`Fill a bucket for 10 seconds
L/min ≈ (liters collected) × 6`}</pre>

      <h2 id="measure-bath" className={h2}>
        How to Estimate Bathtub Fill Volume
      </h2>
      <p className={p}>
        Use capacity × fill fraction, timed fill from a known flow, or marked
        fill lines if available.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Bath vs Shower Calculation Mistakes
      </h2>
      <p className={p}>
        Confusing habit totals with per-event savings, using geometric capacity
        instead of fill, mixing $/L with $/m³, and applying electricity prices to
        gas heat.
      </p>

      <h2 id="water-tips" className={h2}>
        Water Conservation Tips
      </h2>
      <p className={p}>
        Turn off spray while soaping when safe, fix drips, and match fill to
        comfort—not habit alone.
      </p>

      <h2 id="energy-tips" className={h2}>
        Energy Conservation Tips
      </h2>
      <p className={p}>
        Lower setpoints slightly, insulate hot pipes where appropriate, and
        maintain efficient heaters.
      </p>

      <h2 id="assumptions" className={h2}>
        Understanding Comparison Assumptions
      </h2>
      <p className={p}>
        Density ≈ 1 kg/L, steady flow, no standby tank loss, and user-supplied
        tariffs. Real homes differ.
      </p>

      <h2 id="bath-less" className={h2}>
        When a Bath May Use Less Water Than a Shower
      </h2>
      <p className={p}>
        Short fills versus long high-flow showers tip the liters toward the bath.
      </p>

      <h2 id="utility" className={h2}>
        Practical Ways to Reduce Bathroom Utility Costs
      </h2>
      <p className={p}>
        Combine shorter showers, efficient fixtures, and accurate local rates in
        this calculator to prioritize the biggest modeled savings.
      </p>

      <h2 id="bvs-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BVS_FAQS]} />
      </div>
    </article>
  );
}
