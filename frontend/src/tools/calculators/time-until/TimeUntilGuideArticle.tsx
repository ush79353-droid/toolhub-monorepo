import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIME_UNTIL_FAQS } from './content';

export function TimeUntilGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Until Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Time Until Calculator finds how much time remains between a
          starting date/time and a target date/time. Use it for upcoming events,
          birthdays, holidays, deadlines, expiration dates, personal milestones,
          and project due dates. Results show days, hours, minutes, and seconds.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you exactly calculate how much time until a date?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Identify the starting date and time (now, or any From you choose).
          </li>
          <li>Identify the target date and time of the event.</li>
          <li>Subtract the starting date/time from the target date/time.</li>
          <li>
            Convert the difference into days, hours, minutes, and seconds.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Calendar lengths and leap years matter when the span crosses February
          29 or months of different lengths—the calculator uses actual local
          timestamps rather than assuming every month has 30 days.
        </p>
      </section>

      <section id="complete-countdown" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Complete countdown for the time until a date: calculate time left until
          a date in hours, minutes, and seconds
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter a From date/time and a To date/time. The calculator computes the
          millisecond difference, then breaks it into remaining days, hours,
          minutes, and seconds. Total hours, minutes, and seconds are also
          shown.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example: From January 1, 2027, 10:00 AM to January 3, 2027, 12:30 PM →
          2 days, 2 hours, 30 minutes (and 0 seconds). Total hours = 50.5.
        </p>
      </section>

      <section id="spaghetti" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate how much time left until spaghetti will go bad
        </h2>
        <p className="mt-3 text-muted-foreground">
          A date-time countdown can help you see how long remains until a
          package’s printed expiration or use-by date. Check the packaging,
          enter that date (and time if known) as To, and read the remaining
          time. Actual food safety depends on storage and handling—this
          calculator only measures the time difference between dates; it does
          not determine whether food is safe to eat.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other countdowns of time until specific dates and events
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter any valid target—Christmas, Halloween, New Year, birthdays,
          vacations, deadlines, or personal milestones. Related tools:
        </p>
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
              href="/tools/retirement-countdown-calculator"
              className="text-primary hover:underline"
            >
              Retirement Countdown Calculator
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
              href="/tools/day-countdown-calculator"
              className="text-primary hover:underline"
            >
              Day Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pregnancy-countdown-calculator"
              className="text-primary hover:underline"
            >
              Pregnancy Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hour-countdown-calculator"
              className="text-primary hover:underline"
            >
              Hour Countdown Calculator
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
          <FAQAccordion faqs={[...TIME_UNTIL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
