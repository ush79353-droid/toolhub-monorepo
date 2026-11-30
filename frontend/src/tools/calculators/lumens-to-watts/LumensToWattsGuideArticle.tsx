import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LUMENS_TO_WATTS_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function LumensToWattsGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Lumens to Watts Calculator?
      </h2>
      <p className={p}>
        Convert between luminous flux and electrical power using luminous
        efficacy (lm/W), compare bulb technologies at equal brightness, and
        estimate lighting electricity costs and LED savings. Lumens never convert
        to watts without an efficacy value or equivalent assumption.
      </p>

      <h2 id="lumens" className={h2}>
        What Are Lumens?
      </h2>
      <p className={p}>
        Lumens (lm) measure total visible light output—how bright a lamp appears
        in photometric terms, independent of electrical draw.
      </p>

      <h2 id="watts" className={h2}>
        What Are Watts?
      </h2>
      <p className={p}>
        Watts (W) measure electrical power. For lighting bills, watts × hours
        determine energy use in kilowatt-hours.
      </p>

      <h2 id="efficacy" className={h2}>
        What Is Luminous Efficacy?
      </h2>
      <p className={p}>
        Efficacy η is lumens produced per watt consumed (lm/W). Higher efficacy
        means more light for the same electricity.
      </p>

      <h2 id="lm-vs-w" className={h2}>
        Difference Between Lumens and Watts
      </h2>
      <p className={p}>
        Lumens describe brightness; watts describe power. Older “60 W equivalent”
        labels were marketing shortcuts—modern packaging should emphasize
        lumens.
      </p>

      <h2 id="lm-to-w" className={h2}>
        How to Convert Lumens to Watts
      </h2>
      <p className={p}>
        Choose or measure efficacy, then divide flux by efficacy. Example: 1,000
        lm at 100 lm/W needs 10 W.
      </p>

      <h2 id="lm-to-w-formula" className={h2}>
        Lumens to Watts Formula
      </h2>
      <p className={p}>
        P (W) = Φ (lm) / η (lm/W). Kilolumens convert with 1 klm = 1,000 lm before
        dividing.
      </p>

      <h2 id="w-to-lm" className={h2}>
        How to Convert Watts to Lumens
      </h2>
      <p className={p}>
        Multiply power by efficacy. A 12 W lamp at 100 lm/W yields about 1,200
        lm—if optical and thermal losses match the assumed η.
      </p>

      <h2 id="w-to-lm-formula" className={h2}>
        Watts to Lumens Formula
      </h2>
      <p className={p}>Φ (lm) = P (W) × η (lm/W).</p>

      <h2 id="calc-efficacy" className={h2}>
        How to Calculate Luminous Efficacy
      </h2>
      <p className={p}>
        η = Φ / P. Example: 1,200 lm from 12 W → 100 lm/W. Wattage must be
        positive and measured under comparable conditions.
      </p>

      <h2 id="lm-per-w" className={h2}>
        What Is a Lumen per Watt?
      </h2>
      <p className={p}>
        One lumen of luminous flux delivered for each watt of electrical input.
        It is the SI-derived unit used on many LED datasheets.
      </p>

      <h2 id="led-inc" className={h2}>
        LED vs Incandescent Bulbs
      </h2>
      <p className={p}>
        Planning examples often use ~100 lm/W for LED and ~15 lm/W for
        incandescent. At 900 lm that is roughly 9 W vs 60 W—about 85% less
        power.
      </p>

      <h2 id="led-hal" className={h2}>
        LED vs Halogen Bulbs
      </h2>
      <p className={p}>
        Halogen examples near 20 lm/W still draw several times more power than
        LEDs for the same lumen target.
      </p>

      <h2 id="led-cfl" className={h2}>
        LED vs CFL Bulbs
      </h2>
      <p className={p}>
        CFLs (example ~60 lm/W) improved on incandescent lamps; modern LEDs
        usually exceed CFL efficacy while avoiding mercury content.
      </p>

      <h2 id="efficiency" className={h2}>
        Lighting Efficiency Comparison
      </h2>
      <p className={p}>
        Compare technologies at identical lumen targets. Fixture optics, drivers,
        and dirt depreciation can lower system efficacy below bare-bulb figures.
      </p>

      <h2 id="10w-led" className={h2}>
        How Many Lumens Does a 10-Watt LED Produce?
      </h2>
      <p className={p}>
        At 100 lm/W → 1,000 lm; at 150 lm/W → 1,500 lm. Always prefer the labeled
        lumen rating when available.
      </p>

      <h2 id="800-lm" className={h2}>
        How Many Watts Are Needed for 800 Lumens?
      </h2>
      <p className={p}>
        LED at 100 lm/W → 8 W. Incandescent at 15 lm/W → about 53 W.
      </p>

      <h2 id="1000-lm" className={h2}>
        How Many Watts Are Needed for 1,000 Lumens?
      </h2>
      <p className={p}>
        LED 100 lm/W → 10 W; fluorescent 80 lm/W → 12.5 W; halogen 20 lm/W → 50
        W; incandescent 15 lm/W → about 66.7 W.
      </p>

      <h2 id="compare" className={h2}>
        How to Compare Light Bulb Brightness
      </h2>
      <p className={p}>
        Match lumen ratings first. Then estimate watts with each technology’s
        efficacy to understand operating cost.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose Energy-Efficient Bulbs
      </h2>
      <p className={p}>
        Pick the lumen level you need, maximize lm/W within budget and color
        quality (CRI, CCT), and confirm dimmer compatibility when required.
      </p>

      <h2 id="energy" className={h2}>
        How to Calculate Lighting Electricity Consumption
      </h2>
      <p className={p}>
        Daily kWh = (total watts × hours per day) / 1000. Scale by days or 365
        for longer periods.
      </p>

      <h2 id="led-cost" className={h2}>
        How to Estimate LED Electricity Costs
      </h2>
      <p className={p}>
        Cost = energy (kWh) × tariff. Example: five 10 W LEDs for 6 hours → 0.3
        kWh/day; at 30 currency units/kWh → 9 units/day. Currency here is
        denomination only (no FX).
      </p>

      <h2 id="savings" className={h2}>
        How to Calculate LED Energy Savings
      </h2>
      <p className={p}>
        At equal lumens, power saved = old watts − new watts. Percent reduction =
        power saved / old watts × 100.
      </p>

      <h2 id="examples" className={h2}>
        Practical Lumens-to-Watts Examples
      </h2>
      <p className={p}>
        1,000 lm / 100 lm/W = 10 W. 900 lm / 15 lm/W = 60 W. 12 W × 100 lm/W =
        1,200 lm. Efficacy 1,200 / 12 = 100 lm/W.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Conversion Mistakes
      </h2>
      <p className={p}>
        Treating watts as brightness, forgetting efficacy, mixing klm with lm,
        or claiming a lumen method replaces photometric design for critical
        spaces.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/lighting-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Lighting Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/led-savings-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            LED Savings Calculator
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
            href="/tools/appliance-wattage-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Appliance Wattage Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/generator-wattage-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Generator Wattage Calculator
          </Link>
        </li>
      </ul>

      <h2 id="l2w-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...LUMENS_TO_WATTS_FAQS]} />
      </div>
    </article>
  );
}
