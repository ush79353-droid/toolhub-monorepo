import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LIGHTING_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function LightingGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Lighting Calculator?
      </h2>
      <p className={p}>
        Estimate how many lumens and bulbs a room needs from target illuminance
        and area, compare bulb efficacy, optionally adjust for utilization and
        maintenance factors, and project lighting electricity costs.
      </p>

      <h2 id="how-works" className={h2}>
        How Does a Lighting Calculator Work?
      </h2>
      <p className={p}>
        Convert dimensions to square meters, apply lux × area for required
        lumens, divide by bulb output (ceil), and optionally compute reverse lux
        from installed fixtures.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Light Does a Room Need?
      </h2>
      <p className={p}>
        Needs vary by task and contrast. Use editable presets as planning
        examples and verify against local standards when required.
      </p>

      <h2 id="lumens" className={h2}>
        What Are Lumens?
      </h2>
      <p className={p}>
        Lumens (lm) measure total luminous flux from a source—useful for sizing
        how much light you must install.
      </p>

      <h2 id="lux" className={h2}>
        What Is Lux?
      </h2>
      <p className={p}>
        Lux (lx) is illuminance: lumens per square meter on a surface.
      </p>

      <h2 id="fc" className={h2}>
        What Are Foot-Candles?
      </h2>
      <p className={p}>
        Foot-candles (fc) are lumens per square foot. 1 fc = 10.7639104167 lux.
      </p>

      <h2 id="lm-vs-lux" className={h2}>
        Lumens vs Lux
      </h2>
      <p className={p}>
        Lumens describe the lamp; lux describes the result on the plane. Spreading
        the same lumens over a larger area lowers lux.
      </p>

      <h2 id="lux-vs-fc" className={h2}>
        Lux vs Foot-Candles
      </h2>
      <p className={p}>
        Convert with the factor above before multiplying by area in m² for lumen
        sizing.
      </p>

      <h2 id="area" className={h2}>
        How to Calculate Room Area
      </h2>
      <p className={p}>
        Area = length × width after converting both lengths to meters. You may
        also enter area directly in m² or ft².
      </p>

      <h2 id="req-lm" className={h2}>
        How to Calculate Required Lumens
      </h2>
      <p className={p}>
        Required area lumens = lux × area(m²). With UF and MF: lamp lumens =
        (lux × area) / (UF × MF).
      </p>

      <h2 id="formula" className={h2}>
        Lighting Calculator Formula
      </h2>
      <p className={p}>
        Bulbs = ⌈lamp lumens / lm per bulb⌉. Estimated lux = (N × lm × UF × MF) /
        area.
      </p>

      <h2 id="bulbs" className={h2}>
        How to Calculate the Number of Bulbs
      </h2>
      <p className={p}>
        Always round up. Example: 6,000 lm ÷ 800 lm = 7.5 → 8 bulbs.
      </p>

      <h2 id="led" className={h2}>
        How to Choose LED Bulbs
      </h2>
      <p className={p}>
        Match base, rated lumens, color temperature, and dimming. Prefer labeled
        lm and lm/W over wattage stickers alone.
      </p>

      <h2 id="efficacy" className={h2}>
        Understanding Luminous Efficacy
      </h2>
      <p className={p}>
        Efficacy = lm / W. Illustrative presets (e.g., LED ~100 lm/W) are
        editable starting points—not product warranties.
      </p>

      <h2 id="lm-sqft" className={h2}>
        How Many Lumens Per Square Foot?
      </h2>
      <p className={p}>
        Convert target lux to fc (÷ 10.7639) for a rough lm/ft² target, or convert
        area to m² and use lux × m².
      </p>

      <h2 id="bedroom" className={h2}>
        Recommended Lighting for Bedrooms
      </h2>
      <p className={p}>
        Ambient planning often ~100–200 lux; reading lamps add local task light.
      </p>

      <h2 id="living" className={h2}>
        Recommended Lighting for Living Rooms
      </h2>
      <p className={p}>
        Flexible spaces may use ~100–300 lux ambient plus accent layers.
      </p>

      <h2 id="kitchen" className={h2}>
        Recommended Lighting for Kitchens
      </h2>
      <p className={p}>
        General ~200–300 lux; counters often need higher task levels.
      </p>

      <h2 id="bath" className={h2}>
        Recommended Lighting for Bathrooms
      </h2>
      <p className={p}>
        Planning around ~200–300 lux is common; grooming zones may need more and
        better facial lighting geometry.
      </p>

      <h2 id="office" className={h2}>
        Recommended Lighting for Offices
      </h2>
      <p className={p}>
        Desk work is often planned near 300–500 lux. Follow applicable workplace
        guidance for compliance.
      </p>

      <h2 id="workshop" className={h2}>
        Recommended Lighting for Workshops
      </h2>
      <p className={p}>
        Detailed work may target 300–750+ lux depending on task criticality and
        contrast.
      </p>

      <h2 id="energy" className={h2}>
        How to Estimate Lighting Energy Consumption
      </h2>
      <p className={p}>
        Total watts = bulbs × W/bulb. Daily kWh = total W × hours / 1000.
      </p>

      <h2 id="cost" className={h2}>
        How to Calculate Lighting Electricity Costs
      </h2>
      <p className={p}>
        Cost = kWh × rate. Annual ≈ daily cost × 365 in this calculator.
      </p>

      <h2 id="placement" className={h2}>
        How to Plan Bulb Placement
      </h2>
      <p className={p}>
        The layout estimator builds a simple grid from room aspect ratio. It is a
        planning sketch, not a uniformity guarantee.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Lighting Calculator
      </h2>
      <p className={p}>
        Choose design or reverse mode, set lighting type or custom lux, enter
        area, configure bulbs, optionally open UF/MF and energy cost, then review
        cards, charts, and the grid diagram.
      </p>

      <h2 id="example" className={h2}>
        Lighting Calculator Practical Example
      </h2>
      <p className={p}>
        5×4 m room (20 m²) at 300 lux → 6,000 lm. With 800 lm bulbs → 8 fixtures.
        With UF=MF=0.8 → 9,375 lm → 12 bulbs at 800 lm.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Lighting Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing lux with fc without conversion, using fractional bulbs, ignoring
        UF/MF when losses matter, and treating averages as measured point lux.
      </p>

      <h2 id="basic-adv" className={h2}>
        Basic vs Advanced Lighting Design
      </h2>
      <p className={p}>
        Basic assumes UF=MF=1. Advanced multiplies required lamp lumens by
        1/(UF×MF). Neither replaces photometric design for critical spaces.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc space-y-1 pl-5`}>
        <li>
          <Link
            href="/tools/led-savings-calculator"
            className="text-primary underline"
          >
            LED Savings Calculator
          </Link>
        </li>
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
      </ul>

      <h2 id="lighting-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...LIGHTING_FAQS]} />
      </div>
    </article>
  );
}
