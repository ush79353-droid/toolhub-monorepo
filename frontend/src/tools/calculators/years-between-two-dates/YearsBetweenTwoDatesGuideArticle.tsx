import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { YBTD_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function YearsBetweenTwoDatesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Years Between Two Dates Calculator measures how many years
          separate two calendar dates. It counts the actual calendar days
          between your From and To dates (including leap days), then converts
          that span into decimal years using the average Gregorian year of
          365.25 days. Optional Include end date adds the ending calendar day
          to the day count before converting. Expand Other time units for days,
          weeks, months, completed years, and hours.
        </p>
      </section>

      <section id="what-is-a-year" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a year?</h2>
        <p className="mt-3 text-muted-foreground">
          A year is the time Earth takes to complete one circuit around the
          Sun. The Gregorian calendar uses common years of 365 days and leap
          years of 366 days. Averaging three common years and one leap year
          gives 365.25 days—the conversion factor this calculator uses for
          decimal years.
        </p>
        <div className={formulaBox}>
          <p>
            Average Gregorian year = <strong>365.25</strong> days
          </p>
          <p>
            Seconds in an average year ≈ 365.25 × 24 × 60 × 60 ={' '}
            <strong>31,557,600</strong>
          </p>
          <p className="text-xs">
            A calendar year is 365 or 366 days. Decimal years here are day
            totals divided by 365.25—not completed birthday years.
          </p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the years between two dates calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter a start date in the From field.</li>
          <li>Enter an end date in the To field.</li>
          <li>
            Optionally check Include end date? (off by default—the ending day
            is not counted unless checked).
          </li>
          <li>Read Years between (decimal years).</li>
          <li>Expand Other time units for days, weeks, months, and more.</li>
        </ol>
        <div className={calloutClass}>
          Include end date changes the calendar-day total first, then divides
          by 365.25. It does not add one full year to the result.
        </div>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example of calculating the number of years between two dates
        </h2>
        <p className="mt-3 text-muted-foreground">
          From July 1, 2022 to January 1, 2025 (Include end date off):
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Count calendar days from July 1, 2022 up to (not including) January 1, 2025.</li>
          <li>
            That span is <strong>915</strong> days (includes the 2024 leap day).
          </li>
          <li>Divide by 365.25 for decimal years.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Years = 915 ÷ 365.25 ≈ <strong>2.5051</strong>
          </p>
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other time counter calculators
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
              href="/tools/working-days-calculator"
              className="text-primary hover:underline"
            >
              Working Days Calculator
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
              href="/tools/days-between-dates-calculator"
              className="text-primary hover:underline"
            >
              Days Between Dates Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="years-between-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...YBTD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
