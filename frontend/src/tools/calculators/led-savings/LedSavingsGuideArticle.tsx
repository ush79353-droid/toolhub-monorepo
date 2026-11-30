import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LED_SAVINGS_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function LedSavingsGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is an LED Savings Calculator?
      </h2>
      <p className={p}>
        Compare LED and conventional bulbs on electricity use, purchase and
        replacement costs, total ownership cost, energy and money savings, and
        break-even time—using your own prices and tariff, not hardcoded regional
        averages.
      </p>

      <h2 id="how-save" className={h2}>
        How Do LED Bulbs Save Electricity?
      </h2>
      <p className={p}>
        Lower wattage at similar lumen output draws fewer kilowatt-hours:
        Energy = W × hours / 1000. Savings accumulate every hour the lamp is on.
      </p>

      <h2 id="vs-inc" className={h2}>
        LED vs Incandescent Bulbs
      </h2>
      <p className={p}>
        Incandescent lamps convert much of their power to heat. An illustrative
        60 W vs 10 W LED pair can cut energy by ~83% before replacements—always
        edit the watts and prices for your products.
      </p>

      <h2 id="vs-hal" className={h2}>
        LED vs Halogen Bulbs
      </h2>
      <p className={p}>
        Halogen bulbs are often more efficient than classic incandescent but
        still typically higher wattage than LEDs. Use the halogen preset only as
        a starting point.
      </p>

      <h2 id="vs-cfl" className={h2}>
        LED vs CFL Bulbs
      </h2>
      <p className={p}>
        CFLs already reduce wattage versus incandescent; LEDs may still win on
        lifetime and watts. Compare measured values rather than brand lore.
      </p>

      <h2 id="wattage" className={h2}>
        Why Wattage Matters
      </h2>
      <p className={p}>
        Wattage drives energy and operating cost. It does not by itself prove
        equal brightness—pair wattage with lumens when possible.
      </p>

      <h2 id="lumens" className={h2}>
        Understanding Lumens and Brightness
      </h2>
      <p className={p}>
        Lumens measure light output. Efficacy = lm / W. Optional lumen fields in
        this calculator compute efficacy for each side.
      </p>

      <h2 id="energy" className={h2}>
        How to Calculate Electricity Consumption
      </h2>
      <p className={p}>
        kWh = W × usage hours / 1000. Daily cost = daily kWh × rate. Annual
        electricity ≈ daily cost × 365 in this tool.
      </p>

      <h2 id="led-cost" className={h2}>
        How to Calculate LED Electricity Costs
      </h2>
      <p className={p}>
        Multiply LED kWh for the period by your currency/kWh rate (or a
        hours-weighted peak/off-peak average if enabled).
      </p>

      <h2 id="lifetime" className={h2}>
        Understanding Bulb Lifetime
      </h2>
      <p className={p}>
        Lifetime is rated operating hours. Actual life varies with heat, voltage,
        and switching. Treat inputs as planning estimates.
      </p>

      <h2 id="replacements" className={h2}>
        Why Replacement Costs Matter
      </h2>
      <p className={p}>
        Short-lived bulbs buy more units over the same usage hours. Purchases =
        ⌈hours / lifetime⌉ per socket (or 1 if hours = 0). Replacements =
        purchases − 1.
      </p>

      <h2 id="annual" className={h2}>
        Calculating Annual LED Savings
      </h2>
      <p className={p}>
        Annual energy savings ≈ daily kWh savings × 365 × bulbs. Annual money
        from electricity ≈ that energy × rate (replacements are in period TCO).
      </p>

      <h2 id="lifetime-save" className={h2}>
        Calculating Lifetime LED Savings
      </h2>
      <p className={p}>
        Over your selected period, money saved = regular TCO − LED TCO, where TCO
        = electricity + all bulb purchases for that horizon.
      </p>

      <h2 id="break-even" className={h2}>
        How to Calculate the Break-Even Point
      </h2>
      <p className={p}>
        Simple: initial price gap ÷ hourly electricity savings. Ownership-aware:
        scan cumulative costs including replacement jumps and report the first
        crossover where LED ≤ regular.
      </p>

      <h2 id="how-many" className={h2}>
        How Many Bulbs Must Be Replaced?
      </h2>
      <p className={p}>
        Example: 10,000 h usage, LED 25,000 h → 1 LED; regular 1,000 h → 10
        bulbs (9 replacements). Scale by socket count.
      </p>

      <h2 id="save-elec" className={h2}>
        Saving Electricity With LED Lighting
      </h2>
      <p className={p}>
        Reduce watts, shorten unnecessary on-time, and match lumens so you do not
        overspec brighter (and sometimes hungrier) lamps.
      </p>

      <h2 id="ten-bulbs" className={h2}>
        How Much Can 10 LED Bulbs Save?
      </h2>
      <p className={p}>
        At 60 W vs 10 W and 5 h/day: 2.5 kWh/day saved across 10 sockets before
        tariff multiplication.
      </p>

      <h2 id="commercial" className={h2}>
        Commercial LED Lighting Savings
      </h2>
      <p className={p}>
        Long daily schedules amplify savings. Use multi-bulb counts and optional
        TOU weighting for peak-heavy facilities.
      </p>

      <h2 id="home" className={h2}>
        Home Lighting Cost Comparison
      </h2>
      <p className={p}>
        Model frequently used rooms first. Charts show energy, TCO bars,
        cumulative cost paths, and multi-year projections from the same engine.
      </p>

      <h2 id="tariffs" className={h2}>
        Understanding Electricity Tariffs
      </h2>
      <p className={p}>
        Enter your flat rate, or peak and off-peak rates with peak hours/day for
        a weighted average. No live rate APIs are called.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the LED Savings Calculator
      </h2>
      <p className={p}>
        Fill LED and regular fields, usage, rate, bulb count, and period. Review
        comparison cards, charts, and optional emissions. Copy or share the
        summary; reload restores sample defaults.
      </p>

      <h2 id="example" className={h2}>
        Practical LED Savings Example
      </h2>
      <p className={p}>
        LED 10 W @ 500 vs 60 W @ 100, 5 h/day, rate 30: daily elec 1.50 vs 9.00;
        simple break-even ≈ 266.7 usage hours for the purchase premium.
      </p>

      <h2 id="choose" className={h2}>
        Choosing the Right LED Bulb
      </h2>
      <p className={p}>
        Match base type, lumen target, color temperature, and dimming needs.
        Prefer published lifetime and efficacy over wattage stickers alone.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Mistakes When Comparing Bulbs
      </h2>
      <p className={p}>
        Ignoring replacements, comparing unequal brightness, using &gt;24 h/day,
        treating negative savings as gains, and inventing grid emissions without
        a factor.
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
            href="/tools/generator-wattage-calculator"
            className="text-primary underline"
          >
            Generator Wattage Calculator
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
          <Link
            href="/tools/hot-tub-cost-calculator"
            className="text-primary underline"
          >
            Hot Tub Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/appliance-depreciation-calculator"
            className="text-primary underline"
          >
            Appliance Depreciation Calculator
          </Link>
        </li>
      </ul>

      <h2 id="led-savings-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...LED_SAVINGS_FAQS]} />
      </div>
    </article>
  );
}
