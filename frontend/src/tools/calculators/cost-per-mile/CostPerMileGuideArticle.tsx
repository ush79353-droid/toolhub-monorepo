import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COST_PER_MILE_FAQS } from './content';

export function CostPerMileGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Cost per Mile Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Cost per mile shows how much a trip costs for each mile travelled.
          Use it to budget travel, compare routes or carriers, and evaluate
          mileage expenses on a consistent basis. Enter two options below the
          article to see which is cheaper per mile.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate cost per mile
        </h2>
        <p className="mt-3 text-muted-foreground">
          Divide the total cost by the distance travelled in miles:
        </p>
        <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-accent">
          <p className="font-mono text-sm sm:text-base">
            Cost per mile = Total cost ÷ Distance travelled in miles
          </p>
        </div>
        <h3 className="mt-6 text-lg font-semibold text-accent">
          Worked example
        </h3>
        <p className="mt-2 text-muted-foreground">
          Suppose the total trip cost is PKR 175 and the distance is 350 miles:
        </p>
        <div className="mt-3 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm">
          Cost per mile = 175 ÷ 350 = 0.50
        </div>
        <p className="mt-3 text-muted-foreground">
          Result: <strong className="text-accent">PKR 0.50 per mile</strong> —
          on average you spend half a rupee for each mile of that trip.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does price per mile calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the distance for Option A.</li>
          <li>Select miles (mi) or kilometers (km).</li>
          <li>Enter the total cost.</li>
          <li>Select the currency (denomination only).</li>
          <li>Read the calculated price per distance.</li>
          <li>Repeat with Option B.</li>
          <li>Compare both options in “Which one is cheaper?”</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          When either option uses kilometers, the calculator converts to miles
          (1 mile = 1.609344 km) before comparing cost per mile. Both options
          must use the same currency — this tool does not apply exchange rates.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
          <li>
            <Link
              href="/tools/lease-mileage-calculator"
              className="text-primary hover:underline"
            >
              Lease Mileage Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...COST_PER_MILE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
