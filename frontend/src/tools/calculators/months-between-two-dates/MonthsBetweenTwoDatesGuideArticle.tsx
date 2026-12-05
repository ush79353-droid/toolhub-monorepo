import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MBTD_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function MonthsBetweenTwoDatesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Find how many calendar months separate two dates—including completed
          months and a fractional remainder. Useful for contracts, subscriptions,
          planning, and age-like spans. Toggle Include end date when you want the
          ending calendar day counted.
        </p>
      </section>

      <section id="what-is-a-month" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a month?</h2>
        <p className="mt-3 text-muted-foreground">
          A calendar month is a named Gregorian period with 28–31 days. February
          has 28 days in common years and 29 in leap years; other months have 30
          or 31.
        </p>
        <div className={formulaBox}>
          <p>
            Average month length ≈ 365.2425 ÷ 12 ≈ <strong>30.436875</strong>{' '}
            days
          </p>
          <p>
            Average month seconds ≈ 30.436875 × 24 × 60 × 60
          </p>
          <p className="text-xs">
            Average months are approximate. This calculator counts calendar
            months, not fixed 30.436875-day units.
          </p>
        </div>
      </section>

      <section id="example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example of calculating the number of months between dates
        </h2>
        <p className="mt-3 text-muted-foreground">
          From January 1, 2022 to June 29, 2022:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Complete months: January 1 → June 1 = 5 months.</li>
          <li>Remaining days: June 1 → June 29 = 28 days.</li>
          <li>June has 30 days → fraction = 28 ÷ 30.</li>
          <li>
            Total ≈ <strong>5 + 28/30 ≈ 5.933333 months</strong>.
          </li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>M</strong> = M<sub>whole</sub> + D<sub>remaining</sub> ÷ D
            <sub>reference month</sub>
          </p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the months between two dates calculator to find the number
          of months between two dates
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the starting date in From.</li>
          <li>Select the ending date in To.</li>
          <li>Optionally check Include end date.</li>
          <li>Read Months between.</li>
          <li>Change either date to explore other ranges.</li>
        </ol>
        <div className={calloutClass}>
          You can enter dates with the calendar widget or by typing in the date
          field. Try Jan 25, Jun 25, or Dec 25 of the same year to see how the
          span changes.
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other time counter calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
              href="/tools/month-calculator"
              className="text-primary hover:underline"
            >
              Month Calculator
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
          <li>
            <Link
              href="/tools/week-calculator"
              className="text-primary hover:underline"
            >
              Week Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="months-between-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...MBTD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
