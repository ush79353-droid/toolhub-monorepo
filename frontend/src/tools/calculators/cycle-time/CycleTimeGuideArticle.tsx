import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CYCLE_TIME_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function CycleTimeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is Cycle Time?
      </h2>
      <p className={p}>
        Cycle time is the average time associated with producing one completed
        unit over a measured period.
      </p>

      <h2 id="definition" className={h2}>
        Cycle Time Definition
      </h2>
      <p className={p}>
        Here it means net production time divided by units produced—an aggregate
        estimate, not necessarily a stopwatch of a single piece.
      </p>

      <h2 id="formula" className={h2}>
        Cycle Time Formula
      </h2>
      <p className={p}>CT = Net Production Time / Units Produced.</p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Cycle Time
      </h2>
      <p className={p}>
        Convert time to minutes, confirm unit count, then divide. Reverse-solve
        time or quantity when CT is known.
      </p>

      <h2 id="simple-ex" className={h2}>
        Simple Cycle Time Example
      </h2>
      <p className={p}>
        8 hours (480 minutes) and 120 units → CT = 4 minutes/unit.
      </p>

      <h2 id="weekly" className={h2}>
        Weekly Cycle Time Calculation
      </h2>
      <p className={p}>
        Net minutes = D×H×60 − D×breaks − D×downtime, then CT = net / weekly
        units. Example net 2,175 / 450 ≈ 4.83 min/unit.
      </p>

      <h2 id="net" className={h2}>
        Net Production Time Explained
      </h2>
      <p className={p}>
        Scheduled working time minus non-productive deductions you choose to
        exclude (breaks/downtime in weekly mode).
      </p>

      <h2 id="vs-lead" className={h2}>
        Cycle Time vs Lead Time
      </h2>
      <p className={p}>
        Lead time is customer-facing elapsed time; cycle time is production pace
        per unit under your boundaries.
      </p>

      <h2 id="vs-takt" className={h2}>
        Cycle Time vs Takt Time
      </h2>
      <p className={p}>
        Takt = available time / demand. CT below takt means measured pace is
        faster than demand pace for comparable assumptions.
      </p>

      <h2 id="vs-proc" className={h2}>
        Cycle Time vs Processing Time
      </h2>
      <p className={p}>
        Processing time often means touch time on a step; aggregate CT may blend
        steps depending on what you include.
      </p>

      <h2 id="capacity" className={h2}>
        How to Calculate Production Capacity
      </h2>
      <p className={p}>
        Available time ÷ CT. Floor for complete units; remainder is unused time.
      </p>

      <h2 id="output" className={h2}>
        How to Calculate Output Rate
      </h2>
      <p className={p}>Units/hour = 60 / CT_minutes. Example: 5 min → 12/h.</p>

      <h2 id="bottleneck" className={h2}>
        Production Bottlenecks and Cycle Time
      </h2>
      <p className={p}>
        The slowest constrained step often sets throughput; reducing upstream CT
        alone may not raise output.
      </p>

      <h2 id="reduce" className={h2}>
        How to Reduce Cycle Time
      </h2>
      <p className={p}>
        Cut waiting, rework, changeover, and motion waste; remeasure with the
        same definition.
      </p>

      <h2 id="mfg" className={h2}>
        Cycle Time in Manufacturing
      </h2>
      <p className={p}>
        Used for line balancing, capacity planning, and takt comparisons—not as a
        standalone quality score.
      </p>

      <h2 id="service" className={h2}>
        Cycle Time in Restaurants and Services
      </h2>
      <p className={p}>
        Order-to-serve averages follow the same formula when you define the start
        and finish events clearly.
      </p>

      <h2 id="warehouse" className={h2}>
        Cycle Time in Warehousing
      </h2>
      <p className={p}>
        Pick/pack cycle averages help staffing plans when demand (takt) is known.
      </p>

      <h2 id="lean" className={h2}>
        Cycle Time in Lean Manufacturing
      </h2>
      <p className={p}>
        Lean contrasts CT with takt to see if the cell keeps pace—without
        equating that ratio to OEE.
      </p>

      <h2 id="shifts" className={h2}>
        How to Compare Production Shifts
      </h2>
      <p className={p}>
        Compute each shift’s CT, then combine with Σ time / Σ units for a
        weighted average.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Cycle Time Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing units, averaging CTs instead of weighting, including breaks twice,
        or treating pace ratio as OEE.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/unit-price-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Unit Price Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/acceptance-rate-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Acceptance Rate Calculator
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
      </ul>

      <h2 id="ct-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...CYCLE_TIME_FAQS]} />
      </div>
    </article>
  );
}
