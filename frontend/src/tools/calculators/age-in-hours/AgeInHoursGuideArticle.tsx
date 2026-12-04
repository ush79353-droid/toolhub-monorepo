import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_IN_HOURS_FAQS } from './content';

export function AgeInHoursGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Hours Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how many hours you have lived between your date of birth and a
          reference date. Elapsed calendar days (including leap days) are
          multiplied by 24. A custom reference date lets you measure any span;
          birth clock time is not required for this date-only convention.
        </p>
      </section>

      <section id="what-is-an-hour" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is an hour?</h2>
        <p className="mt-3 text-muted-foreground">
          An hour is a standard unit of time equal to 60 minutes or 3,600
          seconds. Twenty-four hours make one day in civil timekeeping. Example:
          three hours after 9:00 is 12:00 on a simple clock face (ignoring
          AM/PM labels).
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1 hour = 60 minutes</li>
          <li>1 hour = 3,600 seconds</li>
          <li>24 hours = 1 day</li>
        </ul>
      </section>

      <section id="history-of-an-hour" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          History of an hour
        </h2>
        <p className="mt-3 text-muted-foreground">
          People once divided daylight with sundials and temporary “hours” that
          changed with the seasons. Mechanical clocks and later standards
          fixed the hour as a uniform 1/24 of a mean solar day, with minutes and
          seconds following a base-60 tradition from earlier mathematical
          cultures. Today’s civil calendars use that fixed 24-hour day for
          everyday date math.
        </p>
      </section>

      <section id="how-to-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find your age in hours
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your date of birth.</li>
          <li>Select the current or reference date.</li>
          <li>Calculate the elapsed calendar days.</li>
          <li>Multiply elapsed days by 24.</li>
          <li>Read your total age in hours.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Formula:{' '}
          <strong className="text-accent">Age in Hours = Elapsed Days × 24</strong>
          . Example: January 1, 2000 to January 1, 2025 → 9,132 days →{' '}
          <strong className="text-accent">219,168 hours</strong>.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our age in hours calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your date of birth.</li>
          <li>Select the reference date (or click Today).</li>
          <li>Wait for automatic calculation.</li>
          <li>Read your total hours.</li>
          <li>Review days, weeks, minutes, seconds, and calendar age.</li>
          <li>Share or reload/clear as needed.</li>
        </ol>
      </section>

      <section id="more-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More chronological age calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/age-in-days-calculator"
              className="text-primary hover:underline"
            >
              Age in Days Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-calculator"
              className="text-primary hover:underline"
            >
              Age Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/chronological-age-calculator"
              className="text-primary hover:underline"
            >
              Chronological Age Calculator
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
              href="/tools/day-counter"
              className="text-primary hover:underline"
            >
              Day Counter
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
          <FAQAccordion faqs={[...AGE_IN_HOURS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
