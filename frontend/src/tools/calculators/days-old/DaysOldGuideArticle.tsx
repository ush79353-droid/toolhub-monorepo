import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_OLD_FAQS } from './content';

export function DaysOldGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days Old Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find out exactly how many days old you are from your date of birth to
          any current or historical date. Switch the unit to weeks, months, or
          years, and compare approximate estimates with exact calendar-day
          arithmetic.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Exact age in calendar days</li>
          <li>Complete weeks with remainder days</li>
          <li>Completed calendar months and years</li>
          <li>Historical or future as-of dates</li>
        </ul>
      </section>

      <section id="approximation" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate how many days old you are: an approximation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Approximate methods are useful for rough estimates but ignore exact
          month lengths and leap-day placement. A common estimate:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Count completed years.</li>
          <li>Multiply years by 365.25 (mean Gregorian year approximation).</li>
          <li>Estimate extra months × ~30.437 days if needed.</li>
          <li>Add remaining days.</li>
          <li>Sum the contributions.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          <strong className="font-medium text-accent">Approximate:</strong>{' '}
          Days ≈ (years × 365.25) + (months × 30.437) + days. The 365.25 factor
          is an average—not a substitute for exact calendar-day counting.
        </div>
      </section>

      <section id="exact" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days old calculations: exact way to calculate how many days old you
          are
        </h2>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          <strong className="font-medium text-accent">Exact:</strong> Days Old =
          Current Date − Date of Birth (UTC calendar-day indices; exclusive
          span).
        </div>
        <p className="mt-3 text-muted-foreground">
          Leap days and actual month lengths are included automatically. Do not
          assume every year has 365 days. Calendar months and years use exact-age
          borrow rather than dividing total days by 30 or 365.
        </p>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Our Days Old Calculator in action: examples of calculating how many
          days old you are
        </h2>
        <p className="mt-3 text-muted-foreground">
          Date of birth September 15, 1987; current date January 20, 2021:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`DOB:     September 15, 1987
As of:   January 20, 2021
Exclusive calendar days = 12,181
Calendar age = 33 years, 4 months, 5 days`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Enter the same dates above to reproduce the result automatically.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other age-related tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
              href="/tools/age-in-days-calculator"
              className="text-primary hover:underline"
            >
              Age in Days Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-weeks-calculator"
              className="text-primary hover:underline"
            >
              Age in Weeks Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-months-calculator"
              className="text-primary hover:underline"
            >
              Age in Months Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-years-calculator"
              className="text-primary hover:underline"
            >
              Age in Years Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-hours-calculator"
              className="text-primary hover:underline"
            >
              Age in Hours Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-minutes-calculator"
              className="text-primary hover:underline"
            >
              Age in Minutes Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-seconds-calculator"
              className="text-primary hover:underline"
            >
              Age in Seconds Calculator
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
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAYS_OLD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
