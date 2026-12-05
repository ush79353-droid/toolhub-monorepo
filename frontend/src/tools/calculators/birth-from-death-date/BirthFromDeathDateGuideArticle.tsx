import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BIRTH_FROM_DEATH_FAQS } from './content';

export function BirthFromDeathDateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Birth From Death Date Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a person&apos;s date of birth from their death date and age
          at death. Choose years, months, or days—the unit changes whether the
          result is a calendar anniversary estimate or an exact day subtraction.
          Completed years alone cannot recover a historically verified birth
          date; treat year-based outputs as estimates.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the birth date from the death date and age at death
        </h2>
        <p className="mt-3 text-muted-foreground">
          Subtract the age from the death date. With years selected, January 10,
          2025 minus 80 years yields January 10, 1945 (month-end and leap-day
          cases clamp when needed). Months use calendar-month subtraction (960
          months ≈ 80 years on the same anniversary). Days subtract elapsed
          calendar days without assuming 365-day years.
        </p>
        <p className="mt-3 text-muted-foreground">
          Limitations: an age of “80 years” means the person had completed 80
          birthdays, so the true DOB could fall anywhere in a year-long window
          relative to the death anniversary. Prefer days (or full Y/M/D records)
          when precision matters.
        </p>
      </section>

      <section id="age-in-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate the birth date from the death date and age in days
        </h2>
        <p className="mt-3 text-muted-foreground">
          Formula:{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
            Birth Date = Death Date − Age in Days
          </code>
          . Example: if someone died on 2025-01-10 after exactly 29,200 elapsed
          days, subtract 29,200 calendar days from that death date. This is more
          exact than converting days into approximate years.
        </p>
      </section>

      <section id="ymd" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate the birth date from the death date with age expressed in
          years, months, and days
        </h2>
        <p className="mt-3 text-muted-foreground">
          When age is recorded as years, months, and days (for example 80 years,
          4 months, 12 days), subtract in sequence: days, then months, then
          years, using calendar-month clamping. Example concept:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Estimated Birth Date =
  Death Date
  − Days
  − Months
  − Years`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          March 31 minus one month becomes February 28 (or 29 in a leap year),
          not an overflow into March. Leap years change February&apos;s length
          and therefore day-based spans that cross February 29.
        </p>
      </section>

      <section id="other-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other age and birth date related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/birthday-calculator"
              className="text-primary hover:underline"
            >
              Birthday Calculator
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
              href="/tools/age-in-years-calculator"
              className="text-primary hover:underline"
            >
              Age in Years Calculator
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
              href="/tools/age-in-days-calculator"
              className="text-primary hover:underline"
            >
              Age in Days Calculator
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
              href="/tools/half-birthday-calculator"
              className="text-primary hover:underline"
            >
              Half Birthday Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Specialized “date of birth”, “birth year”, or “days old” tools are
          linked only when those catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BIRTH_FROM_DEATH_FAQS]} />
        </div>
      </section>
    </article>
  );
}
