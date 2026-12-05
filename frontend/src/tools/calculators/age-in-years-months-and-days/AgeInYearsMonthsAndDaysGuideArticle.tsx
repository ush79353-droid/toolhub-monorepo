import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_YMD_FAQS } from './content';

export function AgeInYearsMonthsAndDaysGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Years, Months, and Days Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Calculate chronological age as completed years, months, and days from
          a date of birth and a reference date. Calendar arithmetic matters:
          month lengths and leap days change the borrow steps. Use it for your
          age or someone else&apos;s age on any selected date.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate age in years, months, and days?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Find the raw differences between birth and current year, month, and
            day.
          </li>
          <li>Start from years = current year − birth year.</li>
          <li>Months = current month − birth month.</li>
          <li>Days = current day − birth day.</li>
          <li>
            If days are negative, borrow one month and add the preceding
            month&apos;s length.
          </li>
          <li>
            If months are negative, borrow one year and add 12 months.
          </li>
          <li>Format the adjusted years, months, and days.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Concept:{' '}
          <strong className="text-accent">
            Years / Months / Days = adjusted calendar differences
          </strong>
          .
        </p>
        <div className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          Raw year − year (or month − month) without borrowing is inaccurate
          when the birthday has not occurred yet or when the day-of-month is
          earlier in the reference month.
        </div>
      </section>

      <section id="age-on-a-date" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How old will someone be / how old someone was on a specific date?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Change Current date to calculate age on a wedding day, historical
          event, birthday, or future date. Example: April 4, 1989 → July 5,
          2022 = <strong className="text-accent">33 years, 3 months, 1 day</strong>
          .
        </p>
      </section>

      <section id="other-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Other tools</h2>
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
              href="/tools/age-in-years-calculator"
              className="text-primary hover:underline"
            >
              Age in Years Calculator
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
          <FAQAccordion faqs={[...AGE_YMD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
