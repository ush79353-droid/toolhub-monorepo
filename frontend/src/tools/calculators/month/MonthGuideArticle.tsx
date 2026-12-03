import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MO_FAQS } from './content';

export function MonthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Month Calculator | Month Counter
        </h2>
        <p className="mt-3 text-muted-foreground">
          A month calculator finds how many complete calendar months (and leftover
          days) lie between two dates. Months are not all the same length, so
          dividing total days by 30 is a rough estimate — this tool uses calendar
          arithmetic instead.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the month calculator — how many months between two dates?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the starting date.</li>
          <li>Select the ending date.</li>
          <li>Read the automatic complete-month and remaining-day result.</li>
          <li>Check the reverse-range note if the end precedes the start.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: 1 Jan 2026 → 1 Jul 2026 ={' '}
          <strong className="text-accent">6 months</strong>. 15 Jan 2026 → 20 Jul
          2026 = <strong className="text-accent">6 months and 5 days</strong>.
          The day-of-month on each side decides whether a month is “complete.”
        </p>
      </section>

      <section id="what-leap" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a leap year?</h2>
        <p className="mt-3 text-muted-foreground">
          A leap year has 366 days because February has 29 days. Leap days keep
          the calendar aligned with Earth’s orbit. Month calculations that cross
          February must know whether that February contains 28 or 29 days.
        </p>
      </section>

      <section id="when-leap" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">When is a leap year?</h2>
        <p className="mt-3 text-muted-foreground">
          Gregorian rule: divisible by 4, except century years must also be
          divisible by 400. Examples: 2024 leap, 2025 not, 2000 leap, 1900 not.
        </p>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/leap-year-calculator"
            className="text-primary hover:underline"
          >
            Leap Year Calculator
          </Link>
          .
        </p>
      </section>

      <section id="behind" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Behind the scenes of the month calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Dates are parsed as calendar YYYY-MM-DD values. Complete months come
          from the same Y/M/D borrowing used across Omega date tools — month-end
          dates clamp predictably when the destination month is shorter. Remaining
          days are the leftover day count after whole months. A separate calendar
          month index difference reports year×12 + month without the day
          remainder. Reverse ranges keep your inputs and show absolute duration.
        </p>
        <p className="mt-3 text-muted-foreground">
          Also see{' '}
          <Link
            href="/tools/date-to-date-calculator"
            className="text-primary hover:underline"
          >
            Date To Date Calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          .
        </p>
      </section>

      <section id="month-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MO_FAQS]} />
        </div>
      </section>
    </article>
  );
}
