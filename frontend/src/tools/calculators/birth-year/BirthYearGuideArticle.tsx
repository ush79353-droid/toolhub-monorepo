import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BIRTH_YEAR_FAQS } from './content';

export function BirthYearGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Birth Year Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate a person&apos;s birth year from their age and a reference
          date. Completed years alone are ambiguous until you know whether that
          date falls before or on/after their birthday. Choose the matching
          option, or use months/days modes when those units are what you know.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the year of birth from the age and date?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="font-medium text-accent">
            Birthday has not occurred
          </strong>{' '}
          (chosen date is before their birthday):
        </p>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Birth Year = Current Year − Age − 1
Example: June 15, 2026, age 52 → 2026 − 52 − 1 = 1973`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          <strong className="font-medium text-accent">
            Birthday has occurred
          </strong>{' '}
          (on or after their birthday):
        </p>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Birth Year = Current Year − Age
Example: June 15, 2026, age 52 → 2026 − 52 = 1974`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Selecting the wrong birthday relation shifts the result by one year.
        </p>
      </section>

      <section id="famous-birth-years" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Famous birth years: an example of calculations of the birth year
        </h2>
        <p className="mt-3 text-muted-foreground">
          Queen Elizabeth II was born on 21 April 1926 and died on 8 September
          2022 at age 96. Using the known completed age at death with the death
          year:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`2022 − 96 = 1926`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Because September is after her April birthday, the “on or after”
          formula matches the verified birth year. Always prefer documented
          vital dates over age-only estimates when historical accuracy matters.
        </p>
      </section>

      <section id="other-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other age related calculators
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
              href="/tools/birth-from-death-date-calculator"
              className="text-primary hover:underline"
            >
              Birth From Death Date Calculator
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
              href="/tools/half-birthday-calculator"
              className="text-primary hover:underline"
            >
              Half Birthday Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          “Date of birth”, “age to birthday”, and “days old” tools are linked
          only when those catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BIRTH_YEAR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
