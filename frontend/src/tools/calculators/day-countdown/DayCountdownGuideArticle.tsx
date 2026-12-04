import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAY_COUNTDOWN_FAQS } from './content';

export function DayCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Day Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count the number of calendar days between two dates—days until a
          birthday, holiday, deadline, or other occasion, or days elapsed since
          a past date. Enter From and To; the result updates automatically using
          exclusive calendar-day arithmetic (starting day excluded).
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the days for a day countdown
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify the starting date and final date.</li>
          <li>Count the remaining days in the starting month.</li>
          <li>Add the days in each complete month between the dates.</li>
          <li>Count the days in the final month.</li>
          <li>Account for leap years when February is included.</li>
          <li>Add all contributions to get the total number of days.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          The calculator performs this as a UTC calendar-day index difference so
          DST does not create off-by-one errors.
        </p>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          An example of day countdown calculations
        </h2>
        <p className="mt-3 text-muted-foreground">
          A school year begins on September 1 and a holiday starts on September
          20:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`From: September 1, 2026
To:   September 20, 2026
Exclusive calendar days = 19
(starting day excluded)`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Month-crossing example — Halloween to New Year&apos;s Eve:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`From: October 31
To:   December 31
November contribution: 30 days
December contribution: 31 days
Total exclusive span = 61 days`}
        </pre>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other calculators for days countdowns and special occasions
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/countdown-calculator"
              className="text-primary hover:underline"
            >
              Countdown Calculator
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
          <li>
            <Link
              href="/tools/birthday-countdown-calculator"
              className="text-primary hover:underline"
            >
              Birthday Countdown Calculator
            </Link>
          </li>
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
              href="/tools/date-to-date-calculator"
              className="text-primary hover:underline"
            >
              Date to Date Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAY_COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
