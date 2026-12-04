import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { VACATION_COUNTDOWN_FAQS } from './content';

export function VacationCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Vacation Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Vacation Countdown Calculator shows how much time remains until
          your trip or holiday begins. Choose a starting date and time (often
          “now”), enter when vacation starts, and read the remaining days,
          hours, minutes, and seconds. Results use your local timezone and the
          actual millisecond span between the two moments.
        </p>
      </section>

      <section id="using-vacation-countdown" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using this vacation countdown calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Planning a summer trip—say to Norway—is easier when you can see the
          wait in concrete units. The calculator is straightforward:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            In the <strong>From</strong> field, select the date and time you want
            to start counting from (defaults to now; optionally keep it synced
            to the live clock).
          </li>
          <li>
            In the <strong>To</strong> field, select the date and time when your
            vacation begins.
          </li>
          <li>
            The calculator automatically shows days, hours, minutes, and seconds
            remaining. When From follows the clock, the display updates each
            second from real timestamps.
          </li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <strong>Example structure:</strong> From a weekday morning to a
          Friday evening departure might show something like “45 days, 12 hours,
          30 minutes, 15 seconds.” Exact values depend on the dates and times you
          enter—never treat a sample figure as a live result.
        </div>
      </section>

      <section id="more-countdown-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More countdown calculators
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
              href="/tools/retirement-countdown-calculator"
              className="text-primary hover:underline"
            >
              Retirement Countdown Calculator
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
              href="/tools/time-until-calculator"
              className="text-primary hover:underline"
            >
              Time Until Calculator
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
              href="/tools/days-until-calculator"
              className="text-primary hover:underline"
            >
              Days Until Calculator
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
        </ul>
      </section>

      <section id="vacation-countdown-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...VACATION_COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
