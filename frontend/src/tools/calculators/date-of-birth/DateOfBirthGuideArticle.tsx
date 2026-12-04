import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DATE_OF_BIRTH_FAQS } from './content';

export function DateOfBirthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Date of Birth Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find someone&apos;s exact calendar age from a known date of birth, or
          estimate a birth date from a supplied age and a reference (On) date.
          Change the On date to measure age at a past or future point in time,
          compare ages across occasions, and read total days lived with optional
          hour and minute totals.
        </p>
      </section>

      <section id="at-a-glance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Date of Birth Calculator at a glance
        </h2>
        <div className="mt-4 space-y-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          <p>
            <strong className="font-medium text-accent">What it does:</strong>{' '}
            Calculates calendar age (Y/M/D) from a birth date, or estimates a
            birth date by subtracting age from the On date.
          </p>
          <p>
            <strong className="font-medium text-accent">Inputs:</strong> On
            date, optional Age + unit (yrs/mos/wks/days), optional Date of
            birth, and Count hours and minutes.
          </p>
          <p>
            <strong className="font-medium text-accent">Results:</strong> Exact
            age or estimated DOB, total days and weeks, and optional hours /
            minutes.
          </p>
          <p>
            <strong className="font-medium text-accent">Important:</strong> Age
            in complete years alone cannot uniquely determine an exact birthday;
            year/month estimates are labelled as estimates.
          </p>
        </div>
      </section>

      <section id="dob-from-age" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the date of birth from the age?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Start with the On (reference) date.</li>
          <li>Subtract the number of years from the reference year.</li>
          <li>Subtract the months in calendar order (month-end clamp).</li>
          <li>Subtract the remaining days.</li>
          <li>Adjust for actual month lengths and leap years.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example — On October 29, 2026, age 25 years, 3 months, and 14 days:
        </p>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`Oct 29, 2026 − 25 years → Oct 29, 2001
Oct 29, 2001 − 3 months → Jul 29, 2001
Jul 29, 2001 − 14 days → Jul 15, 2001`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Subtracting years alone (for example “25 years old”) leaves an entire
          birthday window open—you need months and days, or an exact known DOB,
          for a unique date.
        </p>
      </section>

      <section id="age-from-dob" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculation of age from date of birth
        </h2>
        <p className="mt-3 text-muted-foreground">
          With a known birth date and On date, completed years, remaining months,
          and remaining days use calendar borrow (not a fixed 365-day year).
          Total days are the exclusive date-only span; that is different from
          calendar age. Optional hours and minutes multiply total days by 24 and
          1,440.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example — born January 15, 2000; On January 15, 2026 → 26 years, 0
          months, 0 days.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our date of birth calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the On (reference) date—defaults to today.</li>
          <li>
            Enter a known date of birth to calculate age,{' '}
            <em>or</em> enter Age and select yrs / mos / wks / days to estimate
            a birth date.
          </li>
          <li>
            Optionally enable Count hours and minutes for day-based hour/minute
            totals.
          </li>
          <li>Review the result as it updates automatically.</li>
          <li>Share, reload, or clear when you need a fresh start.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          If both Age and Date of birth are filled, the known date of birth
          takes priority for age calculation.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More than calculating the date of birth: age and date related tools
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
              href="/tools/birth-year-calculator"
              className="text-primary hover:underline"
            >
              Birth Year Calculator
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
              href="/tools/age-in-days-calculator"
              className="text-primary hover:underline"
            >
              Age in Days Calculator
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
              href="/tools/countdown-calculator"
              className="text-primary hover:underline"
            >
              Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-countdown-calculator"
              className="text-primary hover:underline"
            >
              Date Countdown Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DATE_OF_BIRTH_FAQS]} />
        </div>
      </section>
    </article>
  );
}
