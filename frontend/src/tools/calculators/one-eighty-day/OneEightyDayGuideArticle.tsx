import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ONE_EIGHTY_DAY_FAQS } from './content';

export function OneEightyDayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          180 Day Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find the calendar date 180 days before or after any chosen day—or
          measure the span between two dates. Useful for project planning,
          business deadlines, academic schedules, event prep, and personal
          milestones. Supports forward and reverse calculation, include-end
          counting, and optional working-day tallies.
        </p>
      </section>

      <section id="how-to-calculate-today" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate 180 days from today
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Use today&apos;s date (or pick another) in From.</li>
          <li>Keep Time between at 180 days, or change the amount/unit.</li>
          <li>Read the calculated To date.</li>
          <li>Toggle Include end date if you need inclusive counting.</li>
          <li>
            Edit To to reverse-calculate the date 180 days earlier.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Example:</strong> From March 1, 2023
          with exclusive 180 days lands on August 28, 2023; inclusive end
          counting lands on August 27, 2023. Month lengths and leap years are
          handled with UTC civil-date arithmetic so local DST cannot shift the
          day.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the 180 days from a date calculator work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Three modes cover common planning needs:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Forward:</strong> From + duration
            fills To (default 180 days exclusive).
          </li>
          <li>
            <strong className="text-accent">Reverse:</strong> To − duration
            fills From.
          </li>
          <li>
            <strong className="text-accent">Date difference:</strong> once both
            endpoints are known, calendar days and working days summarize the
            span under Include end date.
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Exclusive end means March 1 through March 2 counts as 1 elapsed day.
          Inclusive end counts both endpoints (2). Working time defaults to
          Monday–Friday with weekends excluded; Custom time lets you exclude
          extra dates. No country holiday calendar is applied automatically.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/120-day-calculator"
              className="text-primary hover:underline"
            >
              120 Day Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/100-day-calculator"
              className="text-primary hover:underline"
            >
              100 Day Calculator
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
              href="/tools/date-calculator"
              className="text-primary hover:underline"
            >
              Date Calculator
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
              href="/tools/calendar-calculator"
              className="text-primary hover:underline"
            >
              Calendar Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ONE_EIGHTY_DAY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
