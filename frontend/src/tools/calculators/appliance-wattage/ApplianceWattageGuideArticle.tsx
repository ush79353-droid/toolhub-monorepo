import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { POWER_PRESETS } from './types';
import { APPLIANCE_WATTAGE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function ApplianceWattageGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Appliance Wattage Calculator – Electricity Usage &amp; Cost
      </h2>
      <p className={p}>
        Estimate kilowatt-hours and operating cost for up to 10 household
        appliances from wattage, quantity, hours, duty cycle, and your ¢/kWh
        rate. Results are planning estimates — not a utility bill.
      </p>

      <h2 id="what" className={h2}>
        What Is an Appliance Wattage Calculator?
      </h2>
      <p className={p}>
        A tool that converts appliance power and usage schedules into energy
        (kWh) and cost for one device or a small household set.
      </p>

      <h2 id="wattage" className={h2}>
        What Is Wattage?
      </h2>
      <p className={p}>
        Wattage is electrical power — how fast a device uses energy when
        operating at the stated load.
      </p>

      <h2 id="w-kw" className={h2}>
        Watts vs. Kilowatts
      </h2>
      <p className={p}>1 kilowatt (kW) = 1,000 watts (W). 500 W = 0.5 kW.</p>

      <h2 id="kwh" className={h2}>
        What Is a Kilowatt-Hour?
      </h2>
      <p className={p}>
        A kilowatt-hour is energy: one kilowatt running for one hour, or any
        equivalent product of power and time.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Appliance Wattage
      </h2>
      <p className={p}>
        Use the nameplate watts, or amps × volts. For energy, apply E = P×t/1000
        with quantity and duty cycle.
      </p>

      <h2 id="household" className={h2}>
        Household Appliance Electricity Consumption
      </h2>
      <p className={p}>
        Add each major load, then sum monthly kWh. Simultaneous running watts
        are not always equal to instantaneous meter demand.
      </p>

      <h2 id="daily" className={h2}>
        How to Calculate Daily Energy Consumption
      </h2>
      <p className={p}>
        E_day = P_W × Q × H × (duty/100) / 1000. Optional standby adds energy
        only for hours not counted as active.
      </p>

      <h2 id="monthly" className={h2}>
        How to Calculate Monthly Energy Consumption
      </h2>
      <p className={p}>
        E_month = E_day × days used. Average calendar-day energy = Σ E_month /
        billing days when appliances use different day counts.
      </p>

      <h2 id="bill" className={h2}>
        How to Estimate Your Electricity Bill
      </h2>
      <p className={p}>
        Multiply monthly kWh by your energy rate; add fixed charges separately.
        Tiered rates and taxes are not modeled here.
      </p>

      <h2 id="formula" className={h2}>
        Appliance Wattage Formula
      </h2>
      <p className={p}>
        P_kW = P_W/1000. E_kWh = P_W × t_h / 1000. Cost = E × rate.
      </p>

      <h2 id="fridge" className={h2}>
        How Much Electricity Does a Refrigerator Use?
      </h2>
      <p className={p}>
        Example: 150 W × 24 h × 40% duty × 30 days / 1000 = 43.2 kWh/month.
      </p>

      <h2 id="washer" className={h2}>
        Washing Machine Power Consumption
      </h2>
      <p className={p}>
        Heat-heavy cycles raise average watts. Use cycle energy from the manual
        when available instead of continuous peak watts.
      </p>

      <h2 id="ac" className={h2}>
        Air Conditioner Electricity Consumption
      </h2>
      <p className={p}>
        Cooling load and thermostat cycling dominate. Prefer measured average
        watts over nameplate maximum alone.
      </p>

      <h2 id="tv" className={h2}>
        Television Power Usage
      </h2>
      <p className={p}>
        Example: 100 W × 5 h × 30 days = 15 kWh/month at 100% duty.
      </p>

      <h2 id="fan" className={h2}>
        Electric Fan Power Consumption
      </h2>
      <p className={p}>
        Example: two 75 W fans × 8 h × 30 days = 36 kWh/month.
      </p>

      <h2 id="microwave" className={h2}>
        Microwave Electricity Usage
      </h2>
      <p className={p}>
        High watts, short minutes — enter minutes/day for short runs.
      </p>

      <h2 id="chart" className={h2}>
        Appliance Wattage Chart
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
        {POWER_PRESETS.map((p) => (
          <li key={p.name}>
            {p.name}: {p.watts} W (illustrative)
          </li>
        ))}
      </ul>
      <p className={p}>Actual ratings vary by model and mode.</p>

      <h2 id="duty" className={h2}>
        Understanding Duty Cycles
      </h2>
      <p className={p}>
        Duty cycle scales operating hours to active draw time. Do not apply duty
        twice if your wattage is already an average.
      </p>

      <h2 id="standby" className={h2}>
        Standby Electricity Consumption
      </h2>
      <p className={p}>
        Optional standby watts apply to remaining hours in the day after active
        on-time, without double-counting.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Household Electricity Usage
      </h2>
      <p className={p}>
        Shorten run times, improve efficiency, and cut standby where safe and
        practical.
      </p>

      <h2 id="high-low" className={h2}>
        High-Wattage vs. Low-Wattage Appliances
      </h2>
      <p className={p}>
        High watts cost more per hour; low watts can still dominate monthly kWh
        if they run many hours (like refrigeration).
      </p>

      <h2 id="tariff" className={h2}>
        Electricity Tariffs Explained
      </h2>
      <p className={p}>
        A flat price per kWh is a simple model. Real bills may include tiers,
        taxes, and fixed fees.
      </p>

      <h2 id="efficiency" className={h2}>
        Energy Efficiency and Appliance Ratings
      </h2>
      <p className={p}>
        Labels and certifications compare relative efficiency; they do not
        replace your measured hours and local rate.
      </p>

      <h2 id="examples" className={h2}>
        Worked Household Electricity Examples
      </h2>
      <p className={p}>
        Fridge 43.2 + TV 15 + two fans 36 = 94.2 kWh/month. At $0.12/kWh → $11.30
        energy cost (displayed).
      </p>

      <h2 id="mistakes" className={h2}>
        Common Appliance Wattage Calculation Mistakes
      </h2>
      <p className={p}>
        Using peak instead of average watts, exceeding 24 h/day, double-counting
        duty cycle, and treating estimates as the full utility bill.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm sm:text-base">
        <li>
          <Link
            href="/tools/appliance-depreciation-calculator"
            className="text-primary"
          >
            Appliance Depreciation Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/tesla-charging-cost-calculator" className="text-primary">
            Tesla Charging Cost Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/fuel-cost-calculator" className="text-primary">
            Fuel Cost Calculator
          </Link>
        </li>
      </ul>

      <h2 id="aw-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...APPLIANCE_WATTAGE_FAQS]} />
      </div>
    </article>
  );
}
