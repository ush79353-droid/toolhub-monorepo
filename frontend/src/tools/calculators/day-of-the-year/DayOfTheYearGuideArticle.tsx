import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DOY_FAQS } from './content';

export function DayOfTheYearGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-means" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Does the Term Day of the Year Mean?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The day of the year (ordinal day) numbers each Gregorian calendar date
          from 1 on January 1 through 365 or 366 on December 31. Projects,
          school terms, fiscal tracking, and personal goals often refer to “day
          100” or “day 250” instead of a month and day.
        </p>
        <p className="mt-3 text-muted-foreground">
          Leap years insert February 29, so March–December day numbers sit one
          higher than in a common year. This is not the same as an astronomical
          Julian Day Number.
        </p>
      </section>

      <section id="days-in-year" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Many Days Are There in a Year? How Many Days Are in a Leap Year?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A common year has 365 days. A leap year has 366. Under Gregorian
          rules, years divisible by 400 are leap years; other years divisible by
          100 are not; remaining years divisible by 4 are leap years. Examples:
          2024 and 2000 are leap years; 2025 and 1900 are not.
        </p>
      </section>

      <section id="days-left" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate the Number of Days Left in the Year
        </h2>
        <p className="mt-3 text-muted-foreground">
          Days remaining = total days in the year − day number. Remaining days
          are dates strictly after the selected date, so December 31 has zero
          days left.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example: March 1, 2027 is day 60 of a 365-day year, so 305 days
          remain. December 24, 2026 is day 358 with 7 days left. For spans
          between two arbitrary dates, try the{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>{' '}
          or{' '}
          <Link
            href="/tools/date-to-date-calculator"
            className="text-primary hover:underline"
          >
            Date To Date Calculator
          </Link>
          .
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use Our Day of the Year Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Open the calculator and review today’s ordinal day panel.</li>
          <li>Choose any date with the date picker.</li>
          <li>Read the weekday and formatted date.</li>
          <li>View the day number and year progress.</li>
          <li>Check days remaining and leap-year status.</li>
          <li>Share, reload (refresh today), or clear back to today.</li>
        </ol>
      </section>

      <section id="doy-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DOY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
