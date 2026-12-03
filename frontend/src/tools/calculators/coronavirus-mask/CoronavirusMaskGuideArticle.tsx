import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CM_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function CoronavirusMaskGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Coronavirus Mask Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates how many face masks
        you may need over a period, how inventory and box buys affect purchases,
        and what disposable or reusable supplies may cost. It does not diagnose
        illness or estimate COVID-19 infection risk.
      </p>

      <h2 id="estimate-need" className={h2}>
        How to Estimate the Number of Masks You Need
      </h2>
      <pre className={pre}>{`Active days ≈ planning_days × (days_per_week / 7)
Masks needed ≈ active_days × masks_per_active_day
Buy = max(0, ceil(needed) − inventory)`}</pre>

      <h2 id="disp-vs-reuse" className={h2}>
        Disposable vs. Reusable Masks
      </h2>
      <p className={p}>
        Disposable mode counts consumption over time. Reusable mode sizes an
        inventory that can rotate through cleaning. The modes are not equivalent
        protection models.
      </p>

      <h2 id="mask-types" className={h2}>
        Different Types of Face Masks
      </h2>
      <p className={p}>
        Surgical/medical masks, disposable respirators, reusable respirators, and
        cloth masks differ in design and intended use. Product names alone do not
        prove certification.
      </p>

      <h2 id="surgical-vs-resp" className={h2}>
        Surgical Masks vs. Respirators
      </h2>
      <p className={p}>
        Surgical masks primarily act as barriers; respirators (when approved and
        fitted) are designed to filter inhaled air more tightly. Workplace rules
        may require specific devices and fit testing.
      </p>

      <h2 id="n95" className={h2}>
        What Is an N95 Respirator?
      </h2>
      <p className={p}>
        An N95 is a filtering facepiece class; NIOSH approval and correct fit
        matter. Similar marketing labels (KN95, FFP2, etc.) are not automatically
        equivalent.
      </p>

      <h2 id="daily" className={h2}>
        How to Estimate Daily Mask Usage
      </h2>
      <pre className={pre}>{`Direct: enter masks per active day
Or: M_d = ceil(H_wear / H_per_mask)  // planning assumption only`}</pre>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly Mask Requirements
      </h2>
      <pre className={pre}>{`Weekly = masks_per_active_day × active_days_per_week`}</pre>

      <h2 id="monthly" className={h2}>
        How to Calculate Monthly Mask Requirements
      </h2>
      <p className={p}>
        Average monthly usage ≈ (weekly × 52) / 12. Average month length used for
        period conversion is 365.2425/12 days unless you enter exact dates.
      </p>

      <h2 id="annual" className={h2}>
        How to Estimate Annual Mask Requirements
      </h2>
      <pre className={pre}>{`Annual ≈ weekly × 52`}</pre>

      <h2 id="costs" className={h2}>
        How to Calculate Mask Costs
      </h2>
      <pre className={pre}>{`Purchase cost = masks_to_buy × price
Consumption value = masks_needed × price`}</pre>

      <h2 id="cost-per-mask" className={h2}>
        How to Calculate Cost per Mask
      </h2>
      <p className={p}>
        Use unit price, or for boxes: price per box ÷ masks per box for an
        effective unit price on new boxes.
      </p>

      <h2 id="cost-per-day" className={h2}>
        How to Calculate Mask Cost per Day
      </h2>
      <p className={p}>
        Average calendar-day cost ≈ (weekly masks × price) / 7 from your
        schedule.
      </p>

      <h2 id="household" className={h2}>
        How to Estimate Household Mask Requirements
      </h2>
      <p className={p}>
        Shared-schedule household mode multiplies disposable need by people
        count. Different personal schedules need separate runs.
      </p>

      <h2 id="work" className={h2}>
        How to Calculate Masks Needed for Work
      </h2>
      <p className={p}>
        Set workdays per week and changes per shift over the planning window.
        Follow employer and occupational protocols for device choice.
      </p>

      <h2 id="travel" className={h2}>
        How to Calculate Masks Needed for Travel
      </h2>
      <p className={p}>
        Use trip length as the period, expected wear days, and packed inventory.
      </p>

      <h2 id="inventory" className={h2}>
        How to Plan Mask Inventory
      </h2>
      <p className={p}>
        Subtract on-hand masks (and unopened boxes) from planned need before
        buying. Round purchases up to whole masks or whole boxes.
      </p>

      <h2 id="boxes" className={h2}>
        How to Calculate Masks Needed per Box
      </h2>
      <pre className={pre}>{`Boxes = ceil(masks_still_needed / masks_per_box)
Surplus = boxes×size (+ on-hand boxes) − buy_gap`}</pre>

      <h2 id="compare-prices" className={h2}>
        How to Compare Mask Prices
      </h2>
      <p className={p}>
        Compare effective unit prices under the same usage plan. Lower cost does
        not mean equal filtration or fit.
      </p>

      <h2 id="budget-disp" className={h2}>
        How to Budget for Disposable Masks
      </h2>
      <p className={p}>
        Separate period purchase cost from ongoing weekly/monthly/annual rate
        projections so cash timing stays clear.
      </p>

      <h2 id="reuse-rotation" className={h2}>
        How to Plan Reusable Mask Rotation
      </h2>
      <p className={p}>
        Inventory ≈ people × (wear slots × cleaning pipeline) + spares. Cleaning
        rules follow the manufacturer—not a universal wash recipe.
      </p>

      <h2 id="replacement" className={h2}>
        When Masks May Need Replacement
      </h2>
      <p className={p}>
        Replace when damaged, soiled, wet, difficult to breathe through, or
        otherwise unsuitable—even if the calendar plan says otherwise. There is
        no universal safe interval claimed here.
      </p>

      <h2 id="fit" className={h2}>
        Why Mask Fit Matters
      </h2>
      <p className={p}>
        Gaps around the nose, cheeks, or chin reduce performance. Respirator
        workplaces may require formal fit testing.
      </p>

      <h2 id="materials" className={h2}>
        Understanding Mask Materials
      </h2>
      <p className={p}>
        Layers, electrostatic filtration, and breathability vary by product.
        Material marketing claims are outside this calculator’s scope.
      </p>

      <h2 id="manufacturer" className={h2}>
        Understanding Mask Manufacturer Instructions
      </h2>
      <p className={p}>
        Always prefer the product insert for reuse, cleaning, filter changes, and
        disposal over generic internet rules.
      </p>

      <h2 id="storage" className={h2}>
        Mask Storage Considerations
      </h2>
      <p className={p}>
        Keep clean masks dry and protected from contamination; store according to
        manufacturer guidance.
      </p>

      <h2 id="waste" className={h2}>
        How to Reduce Unnecessary Mask Waste Safely
      </h2>
      <p className={p}>
        Buy closer to real need, use inventory first, and never stretch disposable
        products past suitable condition to “save” money.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Mask Usage Calculation Mistakes
      </h2>
      <p className={p}>
        Treating planning hours as medical limits, equating cloth and respirator
        protection, ignoring inventory, and confusing consumption value with
        purchase cost.
      </p>

      <h2 id="limits" className={h2}>
        Understanding the Limits of Mask Calculators
      </h2>
      <p className={p}>
        Quantity math cannot measure exposure risk, certify products, or replace
        public-health or occupational guidance (CDC, WHO, and workplace rules).
      </p>

      <h2 id="cm-faq" className={h2}>
        Frequently Asked Questions About Masks
      </h2>
      <div className="mt-4">
        <FAQAccordion items={[...CM_FAQS]} />
      </div>
    </article>
  );
}
