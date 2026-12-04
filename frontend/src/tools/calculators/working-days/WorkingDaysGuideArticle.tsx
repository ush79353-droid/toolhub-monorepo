import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WORKING_DAYS_FAQS } from './content';

export function WorkingDaysGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Working Days Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Working Days Calculator finds how many working days fall between
          two dates. Working days differ from calendar days when weekends or
          holidays are excluded. Choose a start and end date, decide whether to
          include the end date, pick a weekend rule, optionally enter holidays,
          and read the result.
        </p>
      </section>

      <section id="working-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Working days</h2>
        <p className="mt-3 text-muted-foreground">
          A calendar week has seven days, Monday through Sunday. Many workplaces
          treat Monday–Friday as working days (weekdays) and Saturday–Sunday as
          the weekend. Some schedules work Saturdays and rest only on Sundays;
          others count every day. Conventions vary by country and organization—
          this calculator lets you include all days, exclude weekends, or
          exclude only Sundays, then subtract holidays you enter.
        </p>
      </section>

      <section id="how-many-working-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many working days between two dates
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Count the calendar days in the selected range.</li>
          <li>Subtract weekend days under your chosen mode.</li>
          <li>Subtract applicable holidays that would otherwise be working days.</li>
          <li>Apply the include-end-date setting.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <strong>Example:</strong> August 1–31, 2022, exclude weekends, include
          end date. Inclusive calendar days = 31; weekend days = 8; working days
          = 31 − 8 = <strong>23</strong>. Excluding the end date or adding
          holidays changes the result.
        </div>
      </section>

      <section id="using-working-days-counter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculating working days with our working days counter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the start date and end date.</li>
          <li>Choose whether to include the end date.</li>
          <li>
            Select a mode: all days, exclude weekends, or exclude only Sundays.
          </li>
          <li>Add up to 50 custom holiday dates if needed.</li>
          <li>Review the calculated working-day result and breakdown.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Manually entered holidays are excluded when they fall in range and
          would otherwise count as working days—regardless of mode.
        </p>
      </section>

      <section id="other-relevant-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other relevant calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/day-counter"
              className="text-primary hover:underline"
            >
              Day Counter Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/number-of-days-calculator"
              className="text-primary hover:underline"
            >
              Number of Days Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/months-between-two-dates-calculator"
              className="text-primary hover:underline"
            >
              Months Between Two Dates Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/years-between-two-dates-calculator"
              className="text-primary hover:underline"
            >
              Years Between Two Dates Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-between-dates-calculator"
              className="text-primary hover:underline"
            >
              Time Between Dates Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/days-between-dates-calculator"
              className="text-primary hover:underline"
            >
              Days Between Dates Calculator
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
      </section>

      <section id="working-days-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...WORKING_DAYS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
