import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CORD_OF_WOOD_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function CordOfWoodGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Cord of Wood Calculator – Firewood Volume, Face Cords & Cost
      </h2>
      <p className={p}>
        Measure stacked firewood, convert to full cords and reference face
        cords, and optionally estimate cost, weight, and heating energy. A cord
        is stacked volume—species does not change the 128 ft³ definition.
      </p>

      <h2 id="what" className={h2}>
        What Is a Cord of Wood?
      </h2>
      <p className={p}>
        A US full cord is 128 cubic feet of stacked firewood, including air gaps
        between logs.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Is a Cord of Wood?
      </h2>
      <p className={p}>
        Volume-wise it is always 128 ft³ when sold as a full cord. Price and
        weight vary by market and moisture.
      </p>

      <h2 id="dims" className={h2}>
        Standard Cord Dimensions
      </h2>
      <p className={p}>
        A common picture is 8 × 4 × 4 ft. Any length × height × depth that
        multiplies to 128 ft³ is one full cord.
      </p>

      <h2 id="ft3" className={h2}>
        How Many Cubic Feet Are in a Cord?
      </h2>
      <p className={p}>128 ft³ of stacked wood.</p>

      <h2 id="m3" className={h2}>
        How Many Cubic Meters Are in a Cord?
      </h2>
      <p className={p}>
        About 3.624556363776 m³ using the exact factor 0.028316846592 m³/ft³.
      </p>

      <h2 id="calc" className={h2}>
        How to Calculate a Cord of Firewood
      </h2>
      <p className={p}>
        Convert dimensions to feet, compute V = L × H × W, then C = V / 128.
      </p>

      <h2 id="face" className={h2}>
        What Is a Face Cord?
      </h2>
      <p className={p}>
        Typically an 8 × 4 ft face one log deep. Volume depends on log length.
      </p>

      <h2 id="face-vs" className={h2}>
        Face Cord vs. Full Cord
      </h2>
      <p className={p}>
        Full cords are standardized at 128 ft³. Face cords are reference
        estimates—always state the log depth used.
      </p>

      <h2 id="rick" className={h2}>
        What Is a Rick of Wood?
      </h2>
      <p className={p}>
        A regional nickname that may mean a face cord. Confirm cubic feet before
        paying.
      </p>

      <h2 id="vary" className={h2}>
        Why Face Cord Dimensions Vary
      </h2>
      <p className={p}>
        Log lengths of 12–24 in change depth and therefore Vf = 8 × 4 ×
        (inches/12).
      </p>

      <h2 id="measure" className={h2}>
        How to Measure a Firewood Stack
      </h2>
      <p className={p}>
        Measure outer length, height, and depth of the neat stack. Sum multiple
        stacks for a combined total.
      </p>

      <h2 id="irregular" className={h2}>
        How to Measure Irregular Wood Stacks
      </h2>
      <p className={p}>
        Approximate with average height/length or split into rectangular
        sections. Loose piles need stacking for a fair cord comparison.
      </p>

      <h2 id="formula" className={h2}>
        Cord of Wood Formula
      </h2>
      <p className={p}>C = (L × H × W) / 128 with dimensions in feet.</p>

      <h2 id="face-formula" className={h2}>
        Face Cord Formula
      </h2>
      <p className={p}>
        F = V / Vf where Vf = 8 × 4 × (log inches / 12). Example: 16 in → Vf ≈
        42.6667 ft³.
      </p>

      <h2 id="pct" className={h2}>
        Cord Percentage Formula
      </h2>
      <p className={p}>
        P = C × 100. Face-cord percentage Pf = F × 100 and may exceed 100%.
      </p>

      <h2 id="cost" className={h2}>
        How to Estimate Firewood Cost
      </h2>
      <p className={p}>
        Cost = quantity × unit price, plus delivery, stacking, other fees, and
        tax on that taxable subtotal. Currency is denomination-only.
      </p>

      <h2 id="price" className={h2}>
        How Much Does a Cord of Wood Cost?
      </h2>
      <p className={p}>
        Local markets set prices. Enter your quote—this calculator does not
        invent market rates.
      </p>

      <h2 id="hard-soft" className={h2}>
        Hardwood vs. Softwood
      </h2>
      <p className={p}>
        Hardwoods often burn denser and longer; softwoods can light easier.
        Neither changes the cord volume definition.
      </p>

      <h2 id="seasoned" className={h2}>
        Seasoned Firewood vs. Green Firewood
      </h2>
      <p className={p}>
        Seasoned wood has lower moisture and usually weighs less per cord than
        green wood of the same species.
      </p>

      <h2 id="moisture" className={h2}>
        How Moisture Content Affects Firewood
      </h2>
      <p className={p}>
        Moisture affects weight, smoke, and usable heat—not the geometric stack
        volume used for cords.
      </p>

      <h2 id="weight" className={h2}>
        How Much Does a Cord of Wood Weigh?
      </h2>
      <p className={p}>
        Weight = C × (lb per cord assumption). Defaults are illustrative and
        editable.
      </p>

      <h2 id="heat" className={h2}>
        How Much Heat Does a Cord of Wood Produce?
      </h2>
      <p className={p}>
        Energy = C × energy per cord. UsefulEnergy = Energy × efficiency.
        Distinguish stored fuel energy from delivered heat.
      </p>

      <h2 id="stack-tips" className={h2}>
        Firewood Stacking Tips
      </h2>
      <p className={p}>
        Keep ends aligned, rows level, and stacks stable. Tight stacking makes
        volume fairer to measure.
      </p>

      <h2 id="storage" className={h2}>
        Firewood Storage and Seasoning
      </h2>
      <p className={p}>
        Elevate off soil, cover the top while leaving sides open for airflow,
        and allow adequate seasoning time for your climate.
      </p>

      <h2 id="buy" className={h2}>
        How to Buy Firewood by Volume
      </h2>
      <p className={p}>
        Ask for stacked dimensions or ft³, clarify full vs face cord, and
        convert before comparing quotes.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Firewood Measurement Mistakes
      </h2>
      <p className={p}>
        Confusing face cords with full cords, measuring loose-thrown piles as
        stacked cords, and forgetting unit conversions.
      </p>

      <h2 id="loose" className={h2}>
        Full Cord vs. Loose-Thrown Firewood
      </h2>
      <p className={p}>
        Loose wood includes more voids. A truck “full” of thrown wood is not
        automatically a stacked cord.
      </p>

      <h2 id="delivery" className={h2}>
        Firewood Delivery Considerations
      </h2>
      <p className={p}>
        Delivery and stacking fees are separate from wood price. Add them
        explicitly in the cost section.
      </p>

      <h2 id="examples" className={h2}>
        Firewood Calculator Examples
      </h2>
      <p className={p}>
        8×4×4 ft → 128 ft³ → 1 cord. 8×4×2 ft → 64 ft³ → 0.5 cord. 8×4×16 in →
        ≈42.67 ft³ → 1 face cord at 16 in reference.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        Try{' '}
        <Link href="/tools/fabric-calculator" className="text-primary underline">
          Fabric Calculator
        </Link>
        ,{' '}
        <Link href="/tools/bag-calculator" className="text-primary underline">
          Bag Calculator
        </Link>
        , and{' '}
        <Link href="/tools/appliance-wattage-calculator" className="text-primary underline">
          Appliance Wattage Calculator
        </Link>{' '}
        for other everyday sizing and energy estimates. Live related links also
        appear from the catalog when available.
      </p>

      <h2 id="cord-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...CORD_OF_WOOD_FAQS]} />
      </div>
    </article>
  );
}
