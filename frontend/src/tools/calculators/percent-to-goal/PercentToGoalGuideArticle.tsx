import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PTG_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'percentage-increase-calculator', label: 'Percentage Increase Calculator' },
  { slug: 'percentage-decrease-calculator', label: 'Percentage Decrease Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-difference-calculator', label: 'Percentage Difference Calculator' },
  { slug: 'percent-error-calculator', label: 'Percent Error Calculator' },
  { slug: 'percentage-point-calculator', label: 'Percentage Point Calculator' },
  { slug: 'time-percentage-calculator', label: 'Time Percentage Calculator' },
] as const;

export function PercentToGoalGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ptg-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Percent to Goal
        </h2>
        <p className="mt-3">
          Percentage = (progress ÷ goal) × 100. Progress is what you have done;
          goal is the target. The result is how far you are toward finishing.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ptg-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          An Example of Percent to Goal Calculation
        </h2>
        <p className="mt-3">
          Saving for a $15,500 car with $8,500 collected: 8500 / 15500 × 100 ≈
          54.84%. About 45.16% of the target remains ($7,000).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Also try the{' '}
          <Link
            href="/tools/percentage-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percentage Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/percentage-change-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percentage Change Calculator
          </Link>
          , or{' '}
          <Link
            href="/tools/percentage-increase-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percentage Increase Calculator
          </Link>
          .
        </p>
      </section>

      <section id="ptg-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Real-Life Applications
        </h2>
        <p className="mt-3">
          Use percent to goal for savings, fundraising, sales quotas, fitness
          targets, course completion, projects, and personal productivity —
          anywhere a current number sits against a clear target.
        </p>
      </section>

      <section id="ptg-remaining" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding Progress and Remaining Goals
        </h2>
        <p className="mt-3">
          Remaining amount = goal − progress. Remaining percentage = 100 −
          percent achieved. A negative remaining amount means the goal was
          exceeded (percent &gt; 100%).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ptg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PTG_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
