import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SINGLE_USAGE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SingleUsageGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Electricity Cost – Single Usage Calculator
      </h2>
      <p className={p}>
        Estimate kilowatt-hours and cost for one appliance session—iron, kettle,
        microwave, heater, and more—using wattage, run time, and your price per
        kWh. This tool is for a single use, not a full monthly bill.
      </p>

      <h2 id="what" className={h2}>
        What Is an Electricity Cost – Single Usage Calculator?
      </h2>
      <p className={p}>
        A focused calculator that prices one operating interval. For recurring
        household planning, use the general Electricity Cost Calculator instead.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Electricity Cost
      </h2>
      <p className={p}>
        Convert power to watts and time to hours, find energy in kWh, then
        multiply by the electricity rate.
      </p>

      <h2 id="formula" className={h2}>
        Electricity Consumption Formula
      </h2>
      <p className={p}>
        E = P × t / 1000, with P in watts and t in hours. Example: 1500 W × 0.5 h
        = 0.75 kWh.
      </p>

      <h2 id="cost-calc" className={h2}>
        How Electricity Cost Is Calculated
      </h2>
      <p className={p}>
        C = E × R. Combined: C = P × t × R / 1000. At 50/kWh, 0.75 kWh costs
        37.50.
      </p>

      <h2 id="one-use" className={h2}>
        How to Calculate Electricity Cost for One Use
      </h2>
      <p className={p}>
        Enter the session wattage and duration (or hours + minutes), set your
        rate, and read energy and cost. Reverse modes solve for power, time,
        rate, or energy when those are the unknowns.
      </p>

      <h2 id="kwh" className={h2}>
        How to Calculate Energy Consumption in kWh
      </h2>
      <p className={p}>
        Multiply watts by hours and divide by 1000. Results also show Wh and kJ
        equivalents (1 kWh = 3,600,000 J).
      </p>

      <h2 id="w-to-kw" className={h2}>
        How to Convert Watts Into Kilowatts
      </h2>
      <p className={p}>1 kW = 1000 W; 1 MW = 1,000,000 W.</p>

      <h2 id="min-to-h" className={h2}>
        How to Convert Minutes Into Hours
      </h2>
      <p className={p}>
        Hours = minutes / 60. Compound entry: 2 h + 30 min = 2.5 hours.
      </p>

      <h2 id="appliance" className={h2}>
        How to Calculate the Cost of Running an Appliance
      </h2>
      <p className={p}>
        Use a preset as a starting wattage, replace it with the nameplate rating,
        enter how long you ran the device, and apply your tariff.
      </p>

      <h2 id="per-min" className={h2}>
        Electricity Cost per Minute vs. per Hour
      </h2>
      <p className={p}>
        Per-hour cost ≈ (W/1000)×R. Per-minute ≈ that value ÷ 60. Hypothetical
        duration tables show 15 minutes through 5 hours without changing your
        session result.
      </p>

      <h2 id="examples" className={h2}>
        Examples of Single-Session Electricity Usage
      </h2>
      <p className={p}>
        100 W for 1 hour at 50/kWh → 0.1 kWh / 5. 2000 W kettle for 5 minutes at
        40/kWh → ≈0.167 kWh / ≈6.67.
      </p>

      <h2 id="iron" className={h2}>
        How Much Does It Cost to Run an Electric Iron?
      </h2>
      <p className={p}>
        Illustrative 1200 W for 20 minutes: E = 0.4 kWh. At 50/kWh → 20. Confirm
        your iron’s rating.
      </p>

      <h2 id="kettle" className={h2}>
        How Much Does It Cost to Use an Electric Kettle?
      </h2>
      <p className={p}>
        Illustrative 2000 W for 5 minutes at 40/kWh ≈ 6.67. Boil time varies with
        volume and starting temperature.
      </p>

      <h2 id="heater" className={h2}>
        How Much Does It Cost to Run a Heater for 30 Minutes?
      </h2>
      <p className={p}>
        1500 W × 0.5 h = 0.75 kWh. At 50/kWh → 37.50 for that half hour.
      </p>

      <h2 id="microwave" className={h2}>
        How Much Electricity Does a Microwave Use?
      </h2>
      <p className={p}>
        Rated watts × minutes/60 / 1000. A 1000 W microwave for 6 minutes uses
        0.1 kWh.
      </p>

      <h2 id="prices" className={h2}>
        Understanding Electricity Prices per kWh
      </h2>
      <p className={p}>
        Enter the rate from your bill or plan. Sample rates in examples are not
        official tariffs.
      </p>

      <h2 id="power-energy" className={h2}>
        What Is the Difference Between Power and Energy?
      </h2>
      <p className={p}>
        Power (W, kW) is the instantaneous rate. Energy (Wh, kWh) is power
        accumulated over time.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Electricity Consumption
      </h2>
      <p className={p}>
        Shorten high-watt sessions, match appliance size to the task, and avoid
        reheating or idling.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Single Usage Calculator
      </h2>
      <p className={p}>
        Pick a mode, optionally choose a preset, enter power and time (or reverse
        fields), set currency and rate, then review energy, cost, and steps.
      </p>

      <h2 id="vs-recurring" className={h2}>
        Single Usage vs. Recurring Electricity Costs
      </h2>
      <p className={p}>
        Single usage prices one run. Monthly planners sum many sessions, standby,
        and bill charges—use the general Electricity Cost Calculator for that.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        See{' '}
        <Link
          href="/tools/electricity-cost-calculator"
          className="text-primary underline"
        >
          Electricity Cost Calculator
        </Link>
        ,{' '}
        <Link
          href="/tools/appliance-wattage-calculator"
          className="text-primary underline"
        >
          Appliance Wattage Calculator
        </Link>
        ,{' '}
        <Link
          href="/tools/appliance-depreciation-calculator"
          className="text-primary underline"
        >
          Appliance Depreciation Calculator
        </Link>
        , and{' '}
        <Link
          href="/tools/tesla-charging-cost-calculator"
          className="text-primary underline"
        >
          Tesla Charging Cost Calculator
        </Link>
        .
      </p>

      <h2 id="su-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SINGLE_USAGE_FAQS]} />
      </div>
    </article>
  );
}
