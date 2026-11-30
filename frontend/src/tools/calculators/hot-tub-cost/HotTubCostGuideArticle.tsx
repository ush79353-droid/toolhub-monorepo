import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HOT_TUB_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function HotTubCostGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Hot Tub Cost Calculator?
      </h2>
      <p className={p}>
        Estimate electricity use and running costs for a hot tub or spa from
        power, rate, and usage—plus optional heater heat-up math, pumps, jets,
        standby, and other operating expenses.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Electricity Does a Hot Tub Use?
      </h2>
      <p className={p}>
        There is no single answer. Heater size, setpoints, insulation, climate,
        and pump schedules dominate. Use rated watts and measured kWh when you
        can.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Hot Tub Electricity Cost
      </h2>
      <p className={p}>
        Energy (kWh) = power (kW) × time (h). Cost = energy × rate. Convert W to
        kW by dividing by 1,000.
      </p>

      <h2 id="daily" className={h2}>
        Hot Tub Running Cost Per Day
      </h2>
      <p className={p}>
        Daily energy = kW × hours/day. Daily cost = daily energy × rate. Example:
        1 kW × 2 h × 0.12 = 0.24.
      </p>

      <h2 id="monthly" className={h2}>
        Hot Tub Running Cost Per Month
      </h2>
      <p className={p}>
        A simple 30-day month multiplies daily energy by 30. An average-year month
        uses 365.2425/12 days. This calculator shows both.
      </p>

      <h2 id="yearly" className={h2}>
        Hot Tub Running Cost Per Year
      </h2>
      <p className={p}>
        Simple projection: daily × 365. Average-year: daily × 365.2425. Or
        monthly operating cost × 12 when using advanced totals.
      </p>

      <h2 id="heater" className={h2}>
        How Much Power Does a Hot Tub Heater Consume?
      </h2>
      <p className={p}>
        Enter the heater’s electrical input rating. Electrical energy for timed
        operation is P × t. Do not multiply rated-input energy by efficiency
        again.
      </p>

      <h2 id="factors" className={h2}>
        What Affects Hot Tub Electricity Consumption?
      </h2>
      <p className={p}>
        Temperature rise, ambient conditions, cover/insulation, filtration
        schedules, jet use, and standby loads.
      </p>

      <h2 id="efficiency" className={h2}>
        Hot Tub Heater Efficiency Explained
      </h2>
      <p className={p}>
        Efficiency converts required thermal energy into estimated electrical
        energy for a heat-up: E_electric = E_thermal / η. Resistance heaters are
        often near high efficiency at the element; tub losses still matter.
      </p>

      <h2 id="water-heat" className={h2}>
        How to Calculate Water Heating Energy
      </h2>
      <p className={p}>
        Q = m·cp·ΔT with cp ≈ 4.186 kJ/(kg·°C) and m ≈ liters (1 L ≈ 1 kg). Divide
        kJ by 3,600 for thermal kWh. If target ≤ initial temperature, heat-up
        energy is zero.
      </p>

      <h2 id="heat-time" className={h2}>
        How Long Does It Take to Heat a Hot Tub?
      </h2>
      <p className={p}>
        Time ≈ electrical energy / heater kW. Real-world times stretch when heat
        escapes to air and ground—treat the result as idealized.
      </p>

      <h2 id="pump" className={h2}>
        Hot Tub Circulation Pump Electricity
      </h2>
      <p className={p}>
        Pump kWh = pump kW × hours/day × days/month. Pumps often run longer than
        jets even at lower wattage.
      </p>

      <h2 id="jets" className={h2}>
        Hot Tub Jets and Additional Equipment
      </h2>
      <p className={p}>
        Add jet pumps, blowers, lights, or ozone as separate equipment rows with
        power and hours so they are not forgotten—or double-counted.
      </p>

      <h2 id="standby" className={h2}>
        Standby Electricity Consumption
      </h2>
      <p className={p}>
        Standby may be entered as watts × 24 h or measured kWh/day. If a meter
        already includes heater/pump energy, do not add those lines again.
      </p>

      <h2 id="insulation" className={h2}>
        How Hot Tub Insulation Affects Running Costs
      </h2>
      <p className={p}>
        Better insulation reduces heat loss and heater run time. Model savings
        with improved monthly kWh or a reduction percentage you supply.
      </p>

      <h2 id="cover" className={h2}>
        Hot Tub Cover and Energy Savings
      </h2>
      <p className={p}>
        Covers cut evaporative and convective losses when fitted well. Enter an
        expected reduction rather than inventing a product-specific number.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Hot Tub Running Costs
      </h2>
      <p className={p}>
        Use the cover, moderate setpoints, shorten jet sessions, maintain seals,
        and shift flexible heating to cheaper rate periods when available.
      </p>

      <h2 id="tou" className={h2}>
        Peak vs Off-Peak Electricity Rates
      </h2>
      <p className={p}>
        Split monthly energy by peak percentage (0–100%), then apply separate
        rates. Peak % + off-peak % = 100%.
      </p>

      <h2 id="vs-total" className={h2}>
        Hot Tub Electricity Cost vs Total Operating Cost
      </h2>
      <p className={p}>
        Electricity is only part of ownership cost. Add user-entered water,
        chemicals, filters, and other expenses for a fuller monthly/yearly view.
      </p>

      <h2 id="maintenance" className={h2}>
        Hot Tub Maintenance Expenses
      </h2>
      <p className={p}>
        Filters, sanitizer, and service are not inferred—enter monthly amounts
        you actually expect.
      </p>

      <h2 id="water" className={h2}>
        Hot Tub Water Replacement Expenses
      </h2>
      <p className={p}>
        Refills have water and reheating costs. Schedule heat-up events
        separately from continuous heater hours so one-time fills are not treated
        as daily reheats unless you say so.
      </p>

      <h2 id="examples" className={h2}>
        Hot Tub Cost Calculation Examples
      </h2>
      <p className={p}>
        Basic: 1,000 W, 2 h/day, 0.12/kWh → 2 kWh and 0.24/day; 60 kWh and 7.20
        per 30-day month; 730 kWh and 87.60 per 365-day year. Heat-up: 1,000 L,
        20→38°C, 95% η → ~20.93 kWh thermal / ~22.03 kWh electric.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Mistakes in Hot Tub Electricity Estimates
      </h2>
      <p className={p}>
        Double-counting standby with heater hours, treating heat-up as daily
        loss maintenance, inventing watts from tub type, and mixing 30-day months
        with average-year months without labeling them.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Hot Tub Cost Calculator
      </h2>
      <p className={p}>
        Start in Basic for a quick P × t × rate estimate. Switch to Advanced for
        heat-up physics, pumps, equipment, standby, TOU rates, and extras. Use
        Savings to compare current vs improved monthly kWh.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc space-y-1 pl-5`}>
        <li>
          <Link
            href="/tools/electricity-cost-calculator"
            className="text-primary underline"
          >
            Electricity Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/electricity-cost-single-usage-calculator"
            className="text-primary underline"
          >
            Electricity Cost – Single Usage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/appliance-wattage-calculator"
            className="text-primary underline"
          >
            Appliance Wattage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/eui-calculator-energy-use-intensity"
            className="text-primary underline"
          >
            EUI Calculator – Energy Use Intensity
          </Link>
        </li>
        <li>
          <Link href="/tools/savings-calculator" className="text-primary underline">
            Savings Calculator
          </Link>
        </li>
      </ul>

      <h2 id="hot-tub-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...HOT_TUB_FAQS]} />
      </div>
    </article>
  );
}
