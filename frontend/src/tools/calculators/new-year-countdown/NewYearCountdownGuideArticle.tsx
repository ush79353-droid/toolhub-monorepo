import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { NEW_YEAR_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground';

export function NewYearCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="why-celebrate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why Do We Celebrate the New Year? The Origin of the New Year&apos;s
          Countdown
        </h2>
        <p className="mt-3 text-muted-foreground">
          New Year&apos;s Day marks the beginning of a new calendar year.
          Under the Gregorian calendar—widely used for civil dating—January 1
          is recognized as New Year&apos;s Day. Cultures worldwide mark the
          turn of the year with fireworks, gatherings, parties, resolutions,
          and community events. Countdown traditions build shared anticipation
          for that midnight transition.
        </p>
        <p className="mt-3 text-muted-foreground">
          The Gregorian calendar, introduced in 1582 and gradually adopted
          thereafter, standardized January 1 as the civil year&apos;s start in
          many countries. New beginnings, reflection, and hope for the year
          ahead remain central themes. Public countdowns—especially in city
          squares—became popular symbols of that shared moment.
        </p>
        <p className="mt-3 text-muted-foreground">
          Note that other traditions celebrate a new year on different dates
          (for example lunar new year festivals). This calculator focuses on
          the Gregorian January 1 midnight in your local timezone.
        </p>
      </section>

      <section id="calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate the New Year Countdown
        </h2>
        <p className="mt-3 text-muted-foreground">
          Remaining Time = Target Date and Time − Starting Date and Time.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the starting date and time (defaults to now).</li>
          <li>Determine the next January 1.</li>
          <li>Set the target to local midnight (00:00:00).</li>
          <li>Subtract starting timestamp from target timestamp.</li>
          <li>
            Convert remaining seconds into days, hours, minutes, and seconds.
          </li>
          <li>Update every second when live clock sync is enabled.</li>
        </ol>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1 day = 24 hours</li>
          <li>1 hour = 60 minutes</li>
          <li>1 minute = 60 seconds</li>
        </ul>
        <div className={calloutClass}>
          Example (local time): From December 4, 2026 at 12:00:00 AM to January
          1, 2027 at 12:00:00 AM is exactly 28 days (2,419,200 seconds). Enter
          those values as From with live sync off to reproduce the span.
        </div>
      </section>

      <section id="after-new-year" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What to Count for After the New Year&apos;s Countdown Is Over
        </h2>
        <p className="mt-3 text-muted-foreground">
          After midnight, you may want other seasonal or personal countdowns.
          These Omega tools use real routes:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/days-until-valentines-day-calculator"
              className="text-primary hover:underline"
            >
              Days Until Valentine&apos;s Day Calculator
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
              href="/tools/vacation-countdown-calculator"
              className="text-primary hover:underline"
            >
              Vacation Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/wedding-countdown-calculator"
              className="text-primary hover:underline"
            >
              Wedding Countdown Calculator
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
              href="/tools/hour-countdown-calculator"
              className="text-primary hover:underline"
            >
              Hour Countdown Calculator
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
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...NEW_YEAR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
