import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LEAD_TIME_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function LeadTimeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2 id="what-is-lt" className="text-xl font-bold tracking-tight text-accent sm:text-2xl">
        What Is Lead Time?
      </h2>
      <p className={p}>
        Lead time is how long it takes from a defined start event to a defined
        finish—ordering to receipt, kickoff to ship, or material request to
        ready-to-use inventory.
      </p>

      <h2 id="what-is-calc" className={h2}>What Is a Lead Time Calculator?</h2>
      <p className={p}>
        A tool that sums manufacturing or supply stages, measures order spans,
        converts units, and estimates completion or required start dates.
      </p>

      <h2 id="mfg" className={h2}>Manufacturing Lead Time Explained</h2>
      <p className={p}>
        Manufacturing lead time usually covers prep, making, and finishing before
        an item is ready for the next handoff.
      </p>

      <h2 id="mfg-formula" className={h2}>Manufacturing Lead Time Formula</h2>
      <p className={p}>
        <code>L = Ppre + Pproduction + Ppost</code> after converting each stage
        into the same time unit.
      </p>

      <h2 id="how-mfg" className={h2}>How to Calculate Manufacturing Lead Time</h2>
      <p className={p}>
        Enter each stage with its unit. Example: 3 + 8 + 2 days = 13 days. Mixed
        units (12 h + 2 d + 6 h) become 66 hours.
      </p>

      <h2 id="pre" className={h2}>Pre-production Lead Time</h2>
      <p className={p}>Planning, setup, materials staging, and approvals before production starts.</p>

      <h2 id="prod" className={h2}>Production Lead Time</h2>
      <p className={p}>Core transformation time on the line or in the shop.</p>

      <h2 id="post" className={h2}>Post-production Lead Time</h2>
      <p className={p}>QA, packaging, curing, or staging after production.</p>

      <h2 id="order" className={h2}>Order Lead Time Explained</h2>
      <p className={p}>
        Receipt date minus order date. Calendar mode counts all days; business
        mode skips weekends/holidays you configure. Start is day 0.
      </p>

      <h2 id="supply" className={h2}>Supply Chain Lead Time Explained</h2>
      <p className={p}>
        Sum of sequential stages. Overlapping work is not modeled—treat the total
        as a sequential estimate.
      </p>

      <h2 id="procurement" className={h2}>Procurement Lead Time</h2>
      <p className={p}>Purchasing cycle from need identification through supplier commitment or receipt.</p>

      <h2 id="supplier" className={h2}>Supplier Lead Time</h2>
      <p className={p}>Supplier processing before goods move to you or to transport.</p>

      <h2 id="shipping" className={h2}>Shipping and Delivery Lead Time</h2>
      <p className={p}>Transit and last-mile time. Include customs/receiving when they apply.</p>

      <h2 id="vs-cycle" className={h2}>Lead Time vs. Cycle Time</h2>
      <p className={p}>Cycle time focuses on process duration per unit; lead time is end-to-end wait.</p>

      <h2 id="vs-takt" className={h2}>Lead Time vs. Takt Time</h2>
      <p className={p}>Takt sets the pace customers require; lead time is how long fulfillment takes.</p>

      <h2 id="vs-proc" className={h2}>Lead Time vs. Processing Time</h2>
      <p className={p}>Processing time is active work; lead time also includes queues and waits.</p>

      <h2 id="cal-biz" className={h2}>Calendar Days vs. Business Days</h2>
      <p className={p}>
        Calendar days use 24-hour elapsed days. Business days use your weekend
        and holiday set—never assumed national calendars.
      </p>

      <h2 id="delivery-date" className={h2}>How to Calculate an Estimated Delivery Date</h2>
      <p className={p}>Add lead duration to the start date. Example: 2026-12-01 + 10 calendar days → 2026-12-11.</p>

      <h2 id="start-date" className={h2}>How to Calculate a Required Start Date</h2>
      <p className={p}>Subtract lead time from the target. Example: 2026-12-20 − 10 → 2026-12-10.</p>

      <h2 id="reduce" className={h2}>How to Reduce Lead Time</h2>
      <p className={p}>Attack the largest stage, cut queues, and only overlap stages when risk allows.</p>

      <h2 id="causes" className={h2}>Causes of Long Lead Times</h2>
      <p className={p}>Waiting, batching, poor information flow, long supplier cycles, and rework.</p>

      <h2 id="inventory" className={h2}>Lead Time in Inventory Management</h2>
      <p className={p}>Longer leads increase reorder points and safety stock needs for the same service level.</p>

      <h2 id="project" className={h2}>Lead Time in Project Management</h2>
      <p className={p}>Use lead estimates to set milestones and buffer critical path handoffs.</p>

      <h2 id="mfg-use" className={h2}>Lead Time in Manufacturing</h2>
      <p className={p}>Quote realistic ship dates and schedule capacity against stage totals.</p>

      <h2 id="ecommerce" className={h2}>Lead Time in E-commerce</h2>
      <p className={p}>Promise windows should match order processing plus shipping—not optimistic zeros.</p>

      <h2 id="logistics" className={h2}>Lead Time in Logistics</h2>
      <p className={p}>Combine lane transit, customs, and receiving when building door-to-door estimates.</p>

      <h2 id="variability" className={h2}>Lead Time Variability</h2>
      <p className={p}>Averages hide spread. Track ranges when reliability matters more than the mean.</p>

      <h2 id="mistakes" className={h2}>Common Lead Time Calculation Mistakes</h2>
      <p className={p}>Mixing units, double-counting overlaps, ignoring weekends, and inventing holidays.</p>

      <h2 id="how-to-use" className={h2}>How to Use the Lead Time Calculator</h2>
      <p className={p}>
        Pick a mode, enter stages or dates, set the result unit, then optionally
        open completion, reverse start, or comparison tools.
      </p>

      <h2 id="examples" className={h2}>Lead Time Calculation Examples</h2>
      <p className={p}>
        Manufacturing 3+8+2=13 days; 2+5+1=8 days; supply 2+3+7+4+2+1=19 days;
        order Dec 1→11 = 10 calendar days; reduce 20→15 = 25%.
      </p>

      <h2 id="lt-faq" className={h2}>Frequently Asked Questions</h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...LEAD_TIME_FAQS]} />
      </div>
    </article>
  );
}
