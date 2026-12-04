import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COST_PER_MINUTE_FAQS } from './content';

export function CostPerMinuteGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Cost per Minute Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Cost per minute shows how much you pay for each minute of a timed
          service or activity. Use it to evaluate consulting sessions, personal
          services, games, subscriptions, and other time-based pricing — and to
          budget more clearly.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate cost per minute
        </h2>
        <p className="mt-3 text-muted-foreground">
          Divide the total cost by the total duration (in matching units):
        </p>
        <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-accent">
          <p className="font-mono text-sm sm:text-base">
            Cost per duration = Total cost ÷ Total duration
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          For a true per-minute rate, convert the duration into minutes first.
        </p>

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Worked example 1
        </h3>
        <p className="mt-2 text-muted-foreground">
          A psychological consulting service charges PKR 40 for 60 minutes:
        </p>
        <div className="mt-3 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm">
          40 ÷ 60 = 0.6667…
        </div>
        <p className="mt-3 text-muted-foreground">
          Result:{' '}
          <strong className="text-accent">
            approximately PKR 0.67 per minute
          </strong>
          .
        </p>

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Worked example 2
        </h3>
        <p className="mt-2 text-muted-foreground">
          A service costs PKR 120 and lasts 2 hours. Convert 2 hours into 120
          minutes:
        </p>
        <div className="mt-3 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm">
          120 ÷ 120 = 1
        </div>
        <p className="mt-3 text-muted-foreground">
          Result: <strong className="text-accent">PKR 1.00 per minute</strong>.
          With the unit set to hours, the same inputs show PKR 60.00 per hour.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the time cost calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the duration of the activity.</li>
          <li>Select seconds, minutes, hours, or days.</li>
          <li>Enter the total associated cost.</li>
          <li>Select the currency (denomination only).</li>
          <li>Read the automatically calculated cost per duration.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          The calculator converts time units behind the scenes so equivalent
          durations produce equivalent per-minute rates.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/cost-per-mile-calculator"
              className="text-primary hover:underline"
            >
              Cost per Mile Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/unit-price-calculator"
              className="text-primary hover:underline"
            >
              Unit Price Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-square-foot-calculator"
              className="text-primary hover:underline"
            >
              Price per Square Foot Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/price-per-square-meter-calculator"
              className="text-primary hover:underline"
            >
              Price per Square Meter Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/mileage-reimbursement-calculator"
              className="text-primary hover:underline"
            >
              Mileage Reimbursement Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...COST_PER_MINUTE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
