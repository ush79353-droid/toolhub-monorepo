import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_BETWEEN_DATES_FAQS } from './content';

export function DaysBetweenDatesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days Between Dates Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how many calendar days separate two dates—event durations, days
          until an occasion, or differences between past and future dates. Choose
          days, weeks, months, or years, and optionally include the end date so
          the count matches inclusive planning calendars.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our days between dates calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Open the From field and select the starting date.</li>
          <li>Open the To field and select the end date.</li>
          <li>Choose the Time between unit (days, weeks, months, or years).</li>
          <li>Enable Include end date when you need inclusive counting.</li>
          <li>Read the result as it updates automatically.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          <strong className="font-medium text-accent">
            Include end date:
          </strong>{' '}
          Selecting the checkbox adds one day to the standard exclusive
          date-difference calculation (same dates become 1 day).
        </div>
      </section>

      <section id="method" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the method used to calculate how many days there are between
          two dates?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert each date to a UTC calendar-day index and subtract. That avoids
          daylight-saving off-by-ones from dividing local timestamps by 24 hours.
          For months and years, use calendar exact-age borrow rather than dividing
          total days by 30 or 365.
        </p>
        <p className="mt-3 text-muted-foreground">
          Worked example — September 1, 2021 to June 5, 2022:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Exclusive calendar days (To − From) = 277
Calendar duration = 0 years, 9 months, 4 days
Inclusive (+1) = 278 days`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Exclusive counting excludes the starting day from the elapsed total.
          Inclusive counting answers “how many calendar dates are in the closed
          interval?”
        </p>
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
              href="/tools/business-days-calculator"
              className="text-primary hover:underline"
            >
              Business Days Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-to-date-calculator"
              className="text-primary hover:underline"
            >
              Date to Date Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/day-countdown-calculator"
              className="text-primary hover:underline"
            >
              Day Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-countdown-calculator"
              className="text-primary hover:underline"
            >
              Date Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/calendar-countdown-calculator"
              className="text-primary hover:underline"
            >
              Calendar Countdown Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAYS_BETWEEN_DATES_FAQS]} />
        </div>
      </section>
    </article>
  );
}
