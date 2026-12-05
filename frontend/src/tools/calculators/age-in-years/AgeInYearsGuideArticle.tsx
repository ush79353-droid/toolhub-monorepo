import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_IN_YEARS_FAQS } from './content';

export function AgeInYearsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Years Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find chronological age from a date of birth and a reference date. The
          primary result uses completed calendar years, months, and days. An
          approximate decimal age (elapsed days ÷ 365.2425) is shown separately
          and is not a substitute for calendar age.
        </p>
      </section>

      <section id="how-to-calculate-age" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate age
        </h2>
        <p className="mt-3 text-muted-foreground">
          Compare birth year/month/day with the reference year/month/day.
          Completed years are not simply current year − birth year: if the
          birthday has not occurred yet, subtract one year, then compute
          remaining months and days with calendar borrow rules.
        </p>
        <p className="mt-3 text-muted-foreground">
          Concept:{' '}
          <strong className="text-accent">
            Age = Completed Calendar Years (+ months and days)
          </strong>
          .
        </p>
      </section>

      <section id="how-to-calculate-someones-age" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate someone&apos;s age in years?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Take the difference between the current year and birth year.</li>
          <li>Check whether the birthday has occurred in the current year.</li>
          <li>Reduce the year difference if the birthday has not occurred.</li>
          <li>Calculate remaining months with month borrow when needed.</li>
          <li>Calculate remaining days with day borrow when needed.</li>
          <li>Display the chronological age.</li>
        </ol>
      </section>

      <section id="birth-date-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate age from birth date example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Date of Birth: April 4, 1989. Reference Date: July 5, 2022.
        </p>
        <p className="mt-3 text-muted-foreground">
          Result:{' '}
          <strong className="text-accent">33 years, 3 months, 1 day</strong>.
          From April 4 to July 4 is three completed months; July 5 adds one
          remaining day after 33 completed years.
        </p>
        <div className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          Calendar age is more accurate than dividing elapsed days by 365.
          Decimal age on this page is only an approximation.
        </div>
      </section>

      <section id="calculate-date-of-birth" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate date of birth
        </h2>
        <p className="mt-3 text-muted-foreground">
          This tool calculates age from a known date of birth. Estimating a
          birth date from an approximate age alone is underdetermined—many
          birth dates can produce the same rounded age. Do not invent an exact
          birth date from a vague age figure.
        </p>
      </section>

      <section id="other-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other useful tools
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
              href="/tools/age-calculator"
              className="text-primary hover:underline"
            >
              Age Calculator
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
              href="/tools/age-in-seconds-calculator"
              className="text-primary hover:underline"
            >
              Age in Seconds Calculator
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
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AGE_IN_YEARS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
