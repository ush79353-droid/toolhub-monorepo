import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DC_FAQS } from './content';

export function DayCounterGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Days Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          People open a day counter for three common gaps: an unknown end date
          (how many days have passed since something started), an unknown start
          date (how many days remain until a deadline), or an unknown duration
          (both dates known, length unknown).
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the From date.</li>
          <li>Choose the To date.</li>
          <li>Decide whether to include the end date.</li>
          <li>Pick Days, Weeks, Months, or Years under Time between.</li>
          <li>Expand Working Time for weekday and holiday rules.</li>
          <li>Expand Custom time to exclude extra dates.</li>
          <li>Read the primary result and optional date summary.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          For add/subtract date math see the{' '}
          <Link
            href="/tools/date-calculator"
            className="text-primary hover:underline"
          >
            Date Calculator
          </Link>
          . For years/months/days breakdown see the{' '}
          <Link
            href="/tools/date-to-date-calculator"
            className="text-primary hover:underline"
          >
            Date To Date Calculator
          </Link>
          .
        </p>
      </section>

      <section id="how-many" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Many Days Between Dates?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Suppose a project starts on Monday, January 4, 2027, and the next
          milestone is Friday, January 8, 2027. Exclusive counting yields 4
          calendar days and 4 Monday–Friday working days. Checking Include end
          date yields 5 calendar days and 5 working days—the full work week.
        </p>
        <p className="mt-3 text-muted-foreground">
          The same pattern applies to vacation length, days until a deadline,
          days since an event, and spans between anniversaries. Prefer exclusive
          counts when measuring elapsed midnights; prefer inclusive counts when
          both calendar dates should be “in” the period. For weekend-aware
          policies with preset modes, the{' '}
          <Link
            href="/tools/business-days-calculator"
            className="text-primary hover:underline"
          >
            Business Days Calculator
          </Link>{' '}
          is a focused alternative.
        </p>
      </section>

      <section id="dc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
