import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ELECTRICITY_COST_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function ElectricityCostGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Electricity Cost Calculator – Watts, kWh & Energy Bills
      </h2>
      <p className={p}>
        Estimate energy use and electricity cost from power, operating time, and
        your rate per kilowatt-hour. Project daily through yearly costs, model
        multiple appliances, optional standby loads, flat / tiered / time-of-use
        tariffs, and extra bill charges.
      </p>

      <h2 id="what" className={h2}>
        What Is an Electricity Cost Calculator?
      </h2>
      <p className={p}>
        A tool that converts electrical power and running time into kilowatt-hours
        and multiplies by a tariff to estimate cost—useful for appliances and
        household planning.
      </p>

      <h2 id="how-works" className={h2}>
        How Does an Electricity Cost Calculator Work?
      </h2>
      <p className={p}>
        It normalizes power to watts and time to hours, computes E = P×t/1000,
        then C = E×R (plus optional fixed fees and tax). Charts update as you
        change inputs.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Does Electricity Cost?
      </h2>
      <p className={p}>
        Retail prices vary by region and plan. Enter your own currency-per-kWh
        rate; sample figures in examples are illustrative only.
      </p>

      <h2 id="consumption" className={h2}>
        How to Calculate Electricity Consumption
      </h2>
      <p className={p}>
        Energy (kWh) = power (W) × time (h) ÷ 1000. Example: 100 W for 10 hours =
        1 kWh.
      </p>

      <h2 id="cost" className={h2}>
        How to Calculate Electricity Cost
      </h2>
      <p className={p}>
        Cost = energy × rate. With 1 kWh at 50 currency units/kWh, cost = 50.
      </p>

      <h2 id="kwh" className={h2}>
        What Is a Kilowatt-Hour?
      </h2>
      <p className={p}>
        One kilowatt of power sustained for one hour—or any equivalent product of
        power and time that equals the same energy.
      </p>

      <h2 id="units" className={h2}>
        Watts vs. Kilowatts vs. Kilowatt-Hours
      </h2>
      <p className={p}>
        W and kW measure power. Wh, kWh, and MWh measure energy. 1 kW = 1000 W;
        1 kWh = 1000 Wh; 1 MWh = 1000 kWh.
      </p>

      <h2 id="formula" className={h2}>
        Electricity Cost Formula
      </h2>
      <p className={p}>
        Combined form: C = P×t×R / 1000. Hourly cost at constant load: C_h =
        (P/1000)×R.
      </p>

      <h2 id="daily" className={h2}>
        How to Calculate Daily Electricity Cost
      </h2>
      <p className={p}>
        Use operating hours per day, not 24, unless the device runs continuously.
        C_d = (P×H_day/1000)×R.
      </p>

      <h2 id="monthly" className={h2}>
        How to Calculate Monthly Electricity Cost
      </h2>
      <p className={p}>
        Multiply daily cost by billing-period days (default 30), or apply a
        tiered tariff to total monthly kWh.
      </p>

      <h2 id="annual" className={h2}>
        How to Calculate Annual Electricity Cost
      </h2>
      <p className={p}>
        This tool multiplies daily cost by 365 when projecting a year. Seasonal
        loads may need separate summer/winter estimates.
      </p>

      <h2 id="appliance" className={h2}>
        How to Calculate Appliance Running Costs
      </h2>
      <p className={p}>
        For each appliance: energy from wattage × schedule × quantity, then
        apply the rate. Sum for household totals in multi-appliance mode.
      </p>

      <h2 id="from-wattage" className={h2}>
        How to Calculate Electricity Usage From Wattage
      </h2>
      <p className={p}>
        Read the nameplate watts (or amps × volts), multiply by hours used, and
        divide by 1000.
      </p>

      <h2 id="w-to-kwh" className={h2}>
        How to Convert Watts to kWh
      </h2>
      <p className={p}>
        kWh = W × hours / 1000. Example: 1500 W × 4 h = 6 kWh.
      </p>

      <h2 id="per-hour" className={h2}>
        How to Calculate Electricity Cost per Hour
      </h2>
      <p className={p}>
        Cost per hour = kilowatts × rate. A 2 kW heater at 40/kWh costs 80 per
        hour.
      </p>

      <h2 id="estimate-bill" className={h2}>
        How to Estimate an Electricity Bill
      </h2>
      <p className={p}>
        Sum appliance energies for the billing window, apply flat or tiered
        rates, then add fixed charges, fuel adjustments, surcharges, discounts,
        and tax.
      </p>

      <h2 id="tariffs" className={h2}>
        Understanding Electricity Tariffs
      </h2>
      <p className={p}>
        Tariffs define how utilities price energy. Always confirm current rates
        with your provider—calculator brackets are user-entered illustrations.
      </p>

      <h2 id="flat-tiered" className={h2}>
        Flat vs. Tiered Electricity Pricing
      </h2>
      <p className={p}>
        Flat: one rate for every kWh. Tiered: successive bands at different
        rates. Marginal billing charges only the kWh inside each band at that
        band’s rate.
      </p>

      <h2 id="peak" className={h2}>
        Peak and Off-Peak Electricity Rates
      </h2>
      <p className={p}>
        Time-of-use plans split hours into peak and off-peak. Allocate operating
        hours to each period and sum E×R for both.
      </p>

      <h2 id="standby" className={h2}>
        How to Calculate Standby Electricity Usage
      </h2>
      <p className={p}>
        Standby kWh = standby watts × quantity × standby hours / 1000. Add it to
        active energy for a fuller estimate.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Electricity Consumption
      </h2>
      <p className={p}>
        Shorten high-power runtimes, raise efficiency, unplug idle loads, and
        shift flexible work to cheaper hours when TOU applies.
      </p>

      <h2 id="tips" className={h2}>
        Electricity-Saving Tips
      </h2>
      <p className={p}>
        Prefer LEDs, maintain HVAC filters, avoid heating empty rooms, use lids
        on pots, and compare appliance kWh before purchases.
      </p>

      <h2 id="compare" className={h2}>
        How to Compare Appliance Running Costs
      </h2>
      <p className={p}>
        Put two devices in multi-appliance mode with the same billing period and
        rate, then compare the cost column.
      </p>

      <h2 id="charges" className={h2}>
        Understanding Electricity Bill Charges
      </h2>
      <p className={p}>
        Beyond energy: fixed service fees, fuel/energy adjustments, surcharges,
        discounts, and tax. Toggle optional charges to mirror a sample bill
        layout.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Electricity Cost Calculator
      </h2>
      <p className={p}>
        1) Choose a mode. 2) Enter power, time, and rate (or reverse fields). 3)
        Optionally open schedule, tariff, and charge sections. 4) Review energy,
        costs, charts, and steps. 5) Copy or share results.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        See{' '}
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
        ,{' '}
        <Link
          href="/tools/tesla-charging-cost-calculator"
          className="text-primary underline"
        >
          Tesla Charging Cost Calculator
        </Link>
        , and{' '}
        <Link
          href="/tools/data-usage-calculator"
          className="text-primary underline"
        >
          Data Usage Calculator
        </Link>{' '}
        for related energy and usage planners.
      </p>

      <h2 id="ec-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ELECTRICITY_COST_FAQS]} />
      </div>
    </article>
  );
}
