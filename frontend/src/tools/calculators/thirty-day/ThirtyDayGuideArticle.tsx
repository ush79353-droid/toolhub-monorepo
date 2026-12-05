import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { THIRTY_DAY_FAQS } from './content';

export function ThirtyDayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          30 Day Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          A simple tool for finding the date 30 days from today or any selected
          date—or measuring the span between two dates. Common uses include
          project deadlines, monthly goals, short-term challenges, business
          schedules, appointments, and personal milestones. Supports forward,
          reverse, and date-difference modes with include-end counting and
          optional working-day tallies.
        </p>
      </section>

      <section id="how-to-calculate-today" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate 30 days from today&apos;s date
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Take today&apos;s date or select another initial date in From.</li>
          <li>Keep Time between at 30 days, or change the amount/unit.</li>
          <li>Review the calculated ending date in To.</li>
          <li>Change the starting date if necessary.</li>
          <li>
            Edit To to reverse-calculate a date 30 days earlier.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Example:</strong> From March 1, 2023
          with exclusive 30 days lands on March 31, 2023; inclusive end
          counting lands on March 30, 2023 (March 1–March 31 exclusive = 30
          elapsed days; inclusive = 31 counted dates). Month lengths and leap
          years use UTC civil-date arithmetic so local DST cannot shift the day.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does 30 day calculator work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Choose From and/or To, set Time between (default 30 days), and
          optionally Include end date. Forward fills To from From; reverse fills
          From from To; once both endpoints are known, calendar and working-day
          totals summarize the span. Change Time between to calculate any
          duration. Working time defaults to Monday–Friday with weekends
          excluded; Custom time lets you exclude extra dates. No country holiday
          calendar is applied automatically.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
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
              href="/tools/120-day-calculator"
              className="text-primary hover:underline"
            >
              120 Day Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/180-day-calculator"
              className="text-primary hover:underline"
            >
              180 Day Calculator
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
          <FAQAccordion faqs={[...THIRTY_DAY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
