import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CALENDAR_COUNTDOWN_FAQS } from './content';

export function CalendarCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calendar Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count how many calendar days separate two dates. The tool compares
          civil calendar dates (not wall-clock hours), so leap days that fall
          between your From and To dates are included and DST does not shift the
          result. Enter From and To to see the exclusive day span instantly.
        </p>
      </section>

      <section id="calendar-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          A brief history of the calendar
        </h2>
        <p className="mt-3 text-muted-foreground">
          Civil calendars evolved from lunar and solar schemes. The Julian
          calendar introduced a leap day every four years; the Gregorian reform
          (1582) refined leap-year rules so century years leap only when
          divisible by 400. Most countries now use the Gregorian calendar for
          civil dating: common years have 365 days and leap years 366.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate a calendar countdown: days between two dates
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the starting (From) date.</li>
          <li>Select the final (To) date.</li>
          <li>Convert each date to a UTC calendar-day index.</li>
          <li>Subtract the indices and take the absolute value.</li>
          <li>Leap days between the dates increase the count by one.</li>
          <li>Read the result as exclusive calendar days (same day = 0).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          This measures calendar-date distance, not the number of exact 24-hour
          periods between local times of day.
        </p>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          An example of calculating a calendar countdown
        </h2>
        <p className="mt-3 text-muted-foreground">
          From September 3, 2025 to September 7, 2026:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Sep 3, 2025 → Sep 3, 2026 = 365 days
Sep 3, 2026 → Sep 7, 2026 = 4 days
Total exclusive span = 369 days`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          (2026 is not a leap year; no February 29 falls in this span.)
        </p>
      </section>

      <section id="other-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More tools to calculate date differences and countdowns
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
          <li>
            <Link
              href="/tools/deadline-calculator"
              className="text-primary hover:underline"
            >
              Deadline Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-calculator"
              className="text-primary hover:underline"
            >
              Date Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/calendar-calculator"
              className="text-primary hover:underline"
            >
              Calendar Calculator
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
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Specialized vacation/retirement/holiday countdown tools are linked
          only when those catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CALENDAR_COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
