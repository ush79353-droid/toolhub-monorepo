import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HOWI_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function HowOldWasIGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Our How Old Was I Calculator tells you your age on any given date in
          the past—or future—with calendar-accurate years, months, and days.
          Revisit a birthday, historical event, or personal milestone, and
          switch the result to total months, weeks, or days when needed.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>How to calculate how old you were on any date.</li>
          <li>How to calculate your age on a given birthday.</li>
          <li>Worked examples of the calendar method.</li>
          <li>Related Omega age and date calculators.</li>
        </ul>
      </section>

      <section id="how-old-was-i-on-that-date" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How old was I on that date? How to calculate your age in the past
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify your birth date and the historical calculation date.</li>
          <li>Find the exclusive calendar-day difference between them.</li>
          <li>
            Convert using calendar months (not a fixed 30-day month) with borrow
            when needed.
          </li>
          <li>Count completed years before the selected date.</li>
          <li>Combine remaining months and days after completed years.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Age</strong> = Calculation Date − Birth Date
          </p>
          <p>
            <strong>Remaining Days</strong> = End Day − Start Day (borrow if
            needed)
          </p>
          <p>
            <strong>Completed Months</strong> = Calendar Month Difference
          </p>
        </div>
        <div className={calloutClass}>
          Months have different lengths. The calculator uses actual calendar
          arithmetic—not a fixed 30- or 31-day month.
        </div>
      </section>

      <section id="how-old-when" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate how old you were when…
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: born January 15, 1983; historical date January 20, 2010.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Years: 2010 − 1983 = 27 (birthday already occurred).</li>
          <li>Months: January → January = 0 remaining months.</li>
          <li>Days: 20 − 15 = 5 remaining days.</li>
          <li>
            Result: <strong>27 years, 0 months, 5 days</strong>.
          </li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Days</strong>: D<sub>remaining</sub> = D<sub>end</sub> − D
            <sub>birth</sub>
          </p>
          <p>
            <strong>Months</strong>: M<sub>remaining</sub> = M<sub>end</sub> − M
            <sub>birth</sub>
          </p>
          <p>
            <strong>Years</strong>: Y<sub>remaining</sub> = Y<sub>end</sub> − Y
            <sub>birth</sub>
          </p>
          <p className="text-xs">
            If a remainder is negative, borrow from the next larger unit.
          </p>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate how old you are with Omega Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your date of birth.</li>
          <li>Select the historical (or future) calculation date.</li>
          <li>Choose Years/Months/Days, Total Months, Weeks, or Days.</li>
          <li>Read the calculated age.</li>
          <li>Change dates to explore other moments.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/how-many-days-have-i-been-alive-calculator"
            className="text-primary hover:underline"
          >
            How Many Days Have I Been Alive Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/days-old-calculator"
            className="text-primary hover:underline"
          >
            Days Old Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/age-calculator"
            className="text-primary hover:underline"
          >
            Age Calculator
          </Link>
          .
        </p>
      </section>

      <section id="how-old-was-i-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HOWI_FAQS]} />
        </div>
      </section>
    </article>
  );
}
