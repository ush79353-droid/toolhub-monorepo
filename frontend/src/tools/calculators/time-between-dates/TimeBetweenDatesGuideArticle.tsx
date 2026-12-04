import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TBD_FAQS } from './content';

export function TimeBetweenDatesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Between Dates Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Time Between Dates Calculator finds the duration between two
          calendar dates—in days, hours, minutes, seconds, weeks, months, or
          years—with optional inclusive end-date counting and a separate Working
          Time tally that can exclude weekends and custom dates.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the time between dates calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your starting date in the From field.</li>
          <li>Enter your ending date in the To field.</li>
          <li>Read the Time between result as it updates automatically.</li>
          <li>
            Enable Include end date if you want the ending calendar date counted.
          </li>
          <li>Choose the desired unit (seconds through years).</li>
          <li>
            Expand Working Time to configure weekdays and weekend/holiday rules.
          </li>
          <li>
            Expand Custom time to exclude additional dates from the working-day
            count only.
          </li>
        </ol>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the time between dates
        </h2>
        <p className="mt-3 text-muted-foreground">
          Calendar-day differences use date-only Gregorian arithmetic—not
          dividing local timestamps by 86,400,000 (which can shift around daylight
          saving). Hours, minutes, and seconds here are conversions of the
          calendar-day count (×24 / ×1,440 / ×86,400), not DST-aware elapsed time.
        </p>

        <h3 className="mt-4 text-lg font-semibold text-accent">Same month</h3>
        <p className="mt-2 text-muted-foreground">
          February 12 to February 19: 19 − 12 = 7 exclusive days.
        </p>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Different months
        </h3>
        <p className="mt-2 text-muted-foreground">
          January 31 to February 2 must account for January’s actual length (31
          days)—not a fixed 30-day month. Exclusive span = 2 days.
        </p>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Different years
        </h3>
        <p className="mt-2 text-muted-foreground">
          December 30 to January 2 crosses the year boundary: exclusive
          difference = 3 days.
        </p>

        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          Remember leap years: a leap year has 366 days, and February has 29 days
          instead of 28. Spans that include February 29 gain one exclusive day
          versus the same month/day pair in a common year.
        </div>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Conversion between days and smaller units
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1 day = 24 hours</li>
          <li>1 hour = 60 minutes</li>
          <li>1 minute = 60 seconds</li>
          <li>1 day = 86,400 seconds</li>
        </ul>

        <h3 className="mt-4 text-lg font-semibold text-accent">
          Conversion into larger units
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>7 days = 1 week (completed weeks + remainder days)</li>
          <li>
            Months and years use calendar exact-age borrow—not days÷30 or
            days÷365
          </li>
          <li>≈365 days ≈ 1 common year; leap years have 366 days</li>
        </ul>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/day-counter"
              className="text-primary hover:underline"
            >
              Day Counter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/number-of-days-calculator"
              className="text-primary hover:underline"
            >
              Number of Days Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/months-between-two-dates-calculator"
              className="text-primary hover:underline"
            >
              Months Between Two Dates Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/days-between-dates-calculator"
              className="text-primary hover:underline"
            >
              Days Between Dates Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-duration-calculator"
              className="text-primary hover:underline"
            >
              Time Duration Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TBD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
