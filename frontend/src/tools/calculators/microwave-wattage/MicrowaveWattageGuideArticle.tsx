import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MICROWAVE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function MicrowaveWattageGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Microwave Wattage Converter?
      </h2>
      <p className={p}>
        Scale package cooking times between microwave output wattages using t₂ =
        t₁ × (P₁ / P₂). It is a first-order estimate for planning—not a guarantee
        of identical doneness or food safety.
      </p>

      <h2 id="how-works" className={h2}>
        How Does a Microwave Work?
      </h2>
      <p className={p}>
        A magnetron generates radio-frequency energy that agitates water and
        other polar molecules, heating food from the inside of the cavity. Power
        delivery varies by model and load.
      </p>

      <h2 id="what-wattage" className={h2}>
        What Is Microwave Wattage?
      </h2>
      <p className={p}>
        Cooking wattage is the rated microwave output available to heat food.
        Common household ovens often fall between about 700 W and 1,200 W.
      </p>

      <h2 id="input-vs-output" className={h2}>
        Microwave Input Power vs Output Power
      </h2>
      <p className={p}>
        Input power is what the appliance draws from the wall. Output power is
        what cooks the food. Always convert with output watts when the label
        provides them.
      </p>

      <h2 id="why-matters" className={h2}>
        Why Microwave Wattage Matters
      </h2>
      <p className={p}>
        The same minutes on a weaker oven deliver less energy, so food may stay
        underheated unless you lengthen time or stir more often.
      </p>

      <h2 id="how-convert" className={h2}>
        How to Convert Microwave Cooking Times
      </h2>
      <p className={p}>
        Read the label wattage and time, enter your oven’s output watts, and
        apply the ratio. Round the display to the nearest second after
        calculating.
      </p>

      <h2 id="formula" className={h2}>
        Microwave Wattage Conversion Formula
      </h2>
      <p className={p}>
        t₂ = t₁ × (P₁ / P₂). Required wattage for a desired time: P₂ = (P₁ × t₁)
        / t₂. Original label time: t₁ = (t₂ × P₂) / P₁.
      </p>

      <h2 id="1000-800" className={h2}>
        Converting Cooking Time From 1,000 W to 800 W
      </h2>
      <p className={p}>
        3:00 (180 s) becomes 180 × 1000/800 = 225 s → 3:45. Percentage change:
        +25%.
      </p>

      <h2 id="800-1000" className={h2}>
        Converting Cooking Time From 800 W to 1,000 W
      </h2>
      <p className={p}>
        5:00 (300 s) becomes 300 × 800/1000 = 240 s → 4:00.
      </p>

      <h2 id="700-900" className={h2}>
        Converting Cooking Time From 700 W to 900 W
      </h2>
      <p className={p}>
        5:00 becomes ≈233.3 s → about 3:53 after rounding to whole seconds.
      </p>

      <h2 id="1200-900" className={h2}>
        Converting Cooking Time From 1,200 W to 900 W
      </h2>
      <p className={p}>
        Multiply by 1200/900 = 1.333. A 2:00 label becomes about 2:40.
      </p>

      <h2 id="read-label" className={h2}>
        How to Read Microwave Cooking Instructions
      </h2>
      <p className={p}>
        Look for “microwave at X watts,” power levels (High/Medium), standing
        time, and stir/rotate steps. Convert High-power minutes first, then keep
        standing time as written unless the package says otherwise.
      </p>

      <h2 id="find-wattage" className={h2}>
        How to Find Your Microwave&apos;s Output Wattage
      </h2>
      <p className={p}>
        Check the rating label on the oven, the manual, or the manufacturer’s
        site. Prefer “microwave output” over “power consumption.”
      </p>

      <h2 id="chart" className={h2}>
        Microwave Wattage Conversion Chart
      </h2>
      <p className={p}>
        From a 1,000 W / 3:00 label, approximate times include 500 W → 6:00, 800
        W → 3:45, 1,200 W → 2:30, and 1,500 W → 2:00. The live table in the
        calculator regenerates these from the formula.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Microwave Wattage Converter
      </h2>
      <p className={p}>
        Choose convert-time mode, enter label watts and time, set your watts,
        read the adjusted time, then use Swap to reverse the conversion when
        needed.
      </p>

      <h2 id="examples" className={h2}>
        Microwave Cooking Time Examples
      </h2>
      <p className={p}>
        4:30 at 1,000 W → 5:38 at 800 W. 2:00 at 1,200 W → 4:00 at 600 W. Same
        watts → same time.
      </p>

      <h2 id="estimates" className={h2}>
        Why Converted Times Are Estimates
      </h2>
      <p className={p}>
        Food mass, shape, ice content, container, and magnetron duty cycle break
        perfect linearity. Start with the estimate, then check doneness.
      </p>

      <h2 id="safety" className={h2}>
        Microwave Cooking Safety
      </h2>
      <p className={p}>
        Heat leftovers until steaming hot throughout, observe standing times, and
        use a thermometer for meats when appropriate. Do not treat a converted
        timer as proof of safety.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Mistakes When Converting Microwave Wattage
      </h2>
      <p className={p}>
        Using input watts, ignoring standing time, skipping stir steps, or
        assuming frozen meals scale perfectly without checking the center.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Heating Food Evenly
      </h2>
      <p className={p}>
        Arrange food in a ring, cover loosely when directed, stir mid-cycle, and
        let standing time finish the cook.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/appliance-wattage-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Appliance Wattage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/electricity-cost-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Electricity Cost Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/electricity-cost-single-usage-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Electricity Cost – Single Usage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/appliance-depreciation-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Appliance Depreciation Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/data-usage-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Data Usage Calculator
          </Link>
        </li>
      </ul>

      <h2 id="mw-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MICROWAVE_FAQS]} />
      </div>
    </article>
  );
}
