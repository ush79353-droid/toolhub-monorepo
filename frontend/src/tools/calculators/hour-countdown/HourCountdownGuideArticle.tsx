import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HC_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function HourCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hour Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          An hour countdown calculator measures how many hours separate two
          date-times. Use it for work schedules, event planning, project
          deadlines, travel planning, and personal time tracking—enter From and
          To, then read total hours plus days, minutes, and seconds.
        </p>
        <p className="mt-3 text-muted-foreground">
          This guide covers the formula for hours between dates, same-day and
          overnight examples, practical uses, related Omega tools, and FAQs.
        </p>
      </section>

      <section id="how-to-calculate-hours" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you calculate hours between two dates?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine the calendar span between the two dates.</li>
          <li>Multiply whole days by 24 for a calendar-style estimate.</li>
          <li>Calculate the clock difference between the two times.</li>
          <li>Combine date and clock differences into total hours.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Hours</strong> = (End Date-Time − Start Date-Time) ÷
            3,600,000
          </p>
          <p>
            <strong>Hours from days</strong> = Days × 24
          </p>
          <p>
            <strong>Total hours</strong> = (Days × 24) + Clock Difference
          </p>
          <p>
            <strong>Total minutes</strong> = Total Hours × 60
          </p>
          <p>
            <strong>Total seconds</strong> = Total Hours × 3600
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          If the clock difference is negative, borrow from the previous calendar
          day (or use timestamps, as this calculator does). Actual elapsed time
          across daylight saving transitions may differ from Days × 24.
        </p>
      </section>

      <section id="hours-between-9am-4pm" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many hours are there between 9 AM and 4 PM?
        </h2>
        <p className="mt-3 text-muted-foreground">
          From 9:00 AM to 4:00 PM on the same day: 9:00 → 09:00 and 4:00 PM →
          16:00 in 24-hour time. 16 − 9 = <strong>7 hours</strong>.
        </p>
        <p className="mt-3 text-muted-foreground">
          Across different dates—August 8, 2026 4:00 PM to August 9, 2026 9:00
          AM: 8 hours remain on August 8 after 4 PM, plus 9 hours from midnight
          to 9 AM → <strong>17 hours</strong>.
        </p>
        <div className={formulaBox}>
          <p>
            Example: August 8, 2026 9:00 AM → August 9, 2026 4:00 PM ={' '}
            <strong>31 hours</strong> (1 day, 7 hours).
          </p>
        </div>
      </section>

      <section id="when-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When to use this hour countdown calculator
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Hours left until leaving work.</li>
          <li>Hours until the next episode of a show.</li>
          <li>Time between two events or appointments.</li>
          <li>Working-hour intervals and shift lengths.</li>
          <li>Trip and deadline planning.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          You only need two dates and times—the calculator handles the rest.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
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
              href="/tools/birthday-countdown-calculator"
              className="text-primary hover:underline"
            >
              Birthday Countdown Calculator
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
          <li>
            <Link
              href="/tools/days-until-calculator"
              className="text-primary hover:underline"
            >
              Days Until Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="hour-countdown-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
