import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ADD_DAYS_FAQS } from './content';

export function AddDaysGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Add Days Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add or subtract any number of calendar days from a date, or measure
          the exact span between two dates. Common uses include project
          planning, deadlines, pregnancy and personal timelines, subscription
          periods, travel planning, event scheduling, contracts, fitness
          programs, and general business calendars. Enter a starting date,
          choose a duration (including zero or negatives), and the result
          updates automatically—without locking you to a fixed 30- or 90-day
          preset.
        </p>
      </section>

      <section id="counting-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Counting days with the days addition calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Click From and select the starting date.</li>
          <li>
            Click To when you want to measure an interval between two dates, or
            leave it blank to add/subtract from From.
          </li>
          <li>Enter the desired duration in Time between.</li>
          <li>Select days, weeks, months, or years as the unit.</li>
          <li>Review the automatically calculated result.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Example:</strong> January 1, 2024
          through December 31, 2024. Because 2024 is a leap year, the exclusive
          elapsed difference is 365 days, while inclusive counting of both
          endpoints produces 366 calendar dates. Those two values are not the
          same—Include end date controls which total the calculator highlights.
        </p>
      </section>

      <section id="features" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Include end date, working time, and custom time features
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Include end date
        </h3>
        <p className="mt-2 text-muted-foreground">
          Unchecked (default) counts elapsed days between From and To. Checked
          includes both endpoints so a one-day step from June 1 to June 2
          counts as two calendar dates. Inclusive forward offsets use |N|−1 so
          the inclusive span length still equals the duration you entered.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Count working time
        </h3>
        <p className="mt-2 text-muted-foreground">
          Calendar days count every civil day in the span. Working days follow
          the weekdays you select (default Monday–Friday) and can exclude
          weekends. Working-day totals are reported separately so they never
          silently replace calendar-day arithmetic.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Include/exclude some weekdays
        </h3>
        <p className="mt-2 text-muted-foreground">
          Expand Working time to tick the days your schedule counts as work.
          Custom time lets you exclude extra dates (leave, shutdowns). Holidays
          are manual entries only—no country holiday dataset is applied
          automatically.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other relevant tools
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
              href="/tools/30-day-calculator"
              className="text-primary hover:underline"
            >
              30 Day Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/45-day-calculator"
              className="text-primary hover:underline"
            >
              45 Day Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/60-day-calculator"
              className="text-primary hover:underline"
            >
              60 Day Calculator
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
              href="/tools/6-month-calculator"
              className="text-primary hover:underline"
            >
              6 Month Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ADD_DAYS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
