import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { NOD_FAQS } from './content';

export function NumberOfDaysGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          The Number of Days Calculator finds how many calendar days separate two
          dates—optionally including the end date—and can tally weekdays,
          weekends, and business days with manual holidays. Use it for project
          spans, trip lengths, deadlines, and inclusive date ranges without
          guessing month lengths.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the number of days calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your first date in the From field.</li>
          <li>Enter the ending date in the To field.</li>
          <li>Choose whether to include the end date.</li>
          <li>Read the Time between result (days, weeks, months, or years).</li>
          <li>
            Expand Business Days for weekday checkboxes, weekend exclusion, and
            holidays.
          </li>
          <li>
            Expand Custom Time to exclude extra calendar dates (leave or
            shutdowns).
          </li>
          <li>Change the dates to calculate another duration.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          You can enter dates with the calendar widget or by typing in the date
          fields. Custom Time excludes dates from the business-day tally; it does
          not switch the tool into clock-hour mode.
        </div>
      </section>

      <section id="how-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the number of days between two dates?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Subtract the starting calendar date from the ending calendar date
          using Gregorian date arithmetic (not a fixed 30-day month). Exclusive
          counting equals To − From midnights. Inclusive counting adds one for
          the ending calendar day. Month lengths and leap years are handled
          automatically.
        </p>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          By default, the example calculation excludes the end date. Enable the
          Include end date checkbox to count the final calendar day.
        </div>
      </section>

      <section id="same-month" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Same month and same year
        </h2>
        <p className="mt-3 text-muted-foreground">
          From April 4, 2022 to April 7, 2022:
        </p>
        <p className="mt-2 font-mono text-sm text-accent">7 − 4 = 3 days</p>
        <p className="mt-2 text-muted-foreground">
          Exclusive result: <strong>3 days</strong>. With Include end date:
        </p>
        <p className="mt-2 font-mono text-sm text-accent">3 + 1 = 4 days</p>
      </section>

      <section id="different-months" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Same year but different months
        </h2>
        <p className="mt-3 text-muted-foreground">
          From May 20, 2022 to July 5, 2022 (exclusive):
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Days in May from the 20th through the 31st: 12 (20–31).</li>
          <li>Complete days in June: 30.</li>
          <li>Days in July before the 5th: 4 (1–4).</li>
          <li>Sum: 12 + 30 + 4 = 46 exclusive days ([From, To)).</li>
          <li>Inclusive end date → 47 days.</li>
        </ol>
      </section>

      <section id="different-years" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Different years</h2>
        <p className="mt-3 text-muted-foreground">
          From January 1, 2024 to January 1, 2025 the exclusive span is{' '}
          <strong>366 days</strong> because 2024 is a leap year. The same
          month/day pair across 2023→2024 yields 365 exclusive days. February 29
          inside a range always adds one calendar day versus a non-leap span.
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
              href="/tools/date-countdown-calculator"
              className="text-primary hover:underline"
            >
              Date Countdown Calculator
            </Link>{' '}
            (exact D/H/M/S between datetimes)
          </li>
        </ul>
      </section>

      <section id="nod-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...NOD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
