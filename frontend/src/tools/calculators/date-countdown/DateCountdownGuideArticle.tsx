import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DATE_COUNTDOWN_FAQS } from './content';

export function DateCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Date Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Calculate the time between two dates — days, hours, minutes, and
          seconds — for events, birthdays, holidays, deadlines, anniversaries,
          travel dates, and historical comparisons. Enter times for a more
          precise countdown.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the countdown from a date to another
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the starting date (and time).</li>
          <li>Enter the target date (and time).</li>
          <li>Compare the years, months, and days.</li>
          <li>Account for month lengths and leap years.</li>
          <li>Calculate the remaining time.</li>
          <li>Include hours, minutes, and seconds when provided.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Calendar-aware calculations matter because months do not all contain
          the same number of days.
        </p>
      </section>

      <section id="adding-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Refining the countdown between dates: adding the time
        </h2>
        <p className="mt-3 text-muted-foreground">
          Time of day changes the result. From 10:30 AM to 2:45 PM the same day
          is 4 hours and 15 minutes. Crossing midnight adds a calendar day while
          the hour/minute remainder reflects the overnight span.
        </p>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example of calculating a countdown and timer to date
        </h2>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Example A: Date-only countdown
        </h3>
        <p className="mt-2 text-muted-foreground">
          July 31 → August 31 is one calendar month (0 years, 1 month, 0 days)
          on the exact-age calendar breakdown — not a fixed “30 days” assumption.
        </p>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Example B: Date and time countdown
        </h3>
        <p className="mt-2 text-muted-foreground">
          From 2:00 PM to 10:45 AM the next day: 20 hours and 45 minutes
          (crossing midnight). Total seconds = 20×3600 + 45×60 = 74,700.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More than calculating the countdown to any date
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
              href="/tools/calendar-countdown-calculator"
              className="text-primary hover:underline"
            >
              Calendar Countdown Calculator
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
              href="/tools/clock-duration-calculator"
              className="text-primary hover:underline"
            >
              Clock Duration Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DATE_COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
