import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EVF_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function ExpertVsFresherGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Hiring managers often face a trade-off: pay more for an experienced
          professional who can contribute sooner, or hire a fresher at a lower
          salary and invest in training. This calculator compares the{' '}
          <em>direct financial cost</em> of both paths—wages over a chosen
          tenure, recruitment expenses, and (for freshers) a one-time training
          budget. Total cash cost is not the same as overall employee value or
          productivity.
        </p>
      </section>

      <section id="evf-expert-cost" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Much Does Hiring an Experienced Person Cost?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Experienced hires often command higher monthly wages because of
          skills and domain knowledge. Recruitment may also cost more if you
          use agencies, specialist ads, or longer interview loops. Tenure
          multiplies the wage bill: twelve months at a high salary can outweigh
          a large one-time hiring fee.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>Salary</strong> — monthly wages paid for the comparison
            period.
          </li>
          <li>
            <strong>Hiring cost</strong> — agency fees, ads, interviews,
            checks, and onboarding administration treated as a one-time sum.
          </li>
          <li>
            <strong>Employment tenure</strong> — months included in the wage
            calculation.
          </li>
        </ol>
        <div className={formulaBox}>
          <p>Cost = Wages × Tenure + Hiring Cost</p>
        </div>
      </section>

      <section id="evf-fresher-cost" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Much Would Hiring a Fresher Cost?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Freshers may accept lower wages but often need structured training,
          materials, mentors, and tools. In this model the training cost is a
          single additional expense for the whole comparison—not multiplied by
          the training-period length. A lower salary can still produce a higher
          total if training and hiring outlays are large.
        </p>
        <div className={formulaBox}>
          <p>Cost = (Wages × Tenure) + Hiring Cost + Training Cost</p>
        </div>
        <div className={calloutClass}>
          Training period explains how long ramp-up lasts; it does not change
          the training-cost amount unless you edit that field yourself.
        </div>
      </section>

      <section id="evf-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use This Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose a display currency (default PKR).</li>
          <li>Enter the expert&apos;s monthly wages.</li>
          <li>Enter the expert hiring cost (use 0 if none).</li>
          <li>Set expert tenure in months (default 12).</li>
          <li>Enter the fresher&apos;s monthly wages.</li>
          <li>Enter the fresher hiring cost.</li>
          <li>Enter the total training cost.</li>
          <li>Enter the training period in months (default 6).</li>
          <li>Set fresher tenure in months (default 12).</li>
          <li>Review both totals, the difference, and the chart.</li>
          <li>See which path costs more for the numbers you entered.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Also weigh role complexity, expected performance, and retention—not
          salary alone—before deciding whom to hire.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/recruitment-process-duration-calculator"
              className="text-primary hover:underline"
            >
              Recruitment Process Duration Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/salary-calculator"
              className="text-primary hover:underline"
            >
              Salary Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/gender-pay-gap-calculator"
              className="text-primary hover:underline"
            >
              Gender Pay Gap Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="evf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...EVF_FAQS]} />
        </div>
      </section>
    </article>
  );
}
