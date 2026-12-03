import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_FAQS } from './content';

export function AgeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What Is My Age?</h2>
        <p className="mt-3 text-muted-foreground">
          Your age is the calendar span from your date of birth to a chosen
          as-of date, usually expressed in completed years, months, and days.
        </p>
      </section>

      <section id="how-old-today" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Old Am I Today? Ask the Age Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Leave Calculate age on as today’s local date, enter your birth date,
          and read the exact age plus totals and next birthday.
        </p>
      </section>

      <section id="from-dob" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Old Are You? Calculate Age From Date of Birth
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: born June 15, 1998 and measured on November 27, 2026 →{' '}
          <strong className="text-accent">28 years, 5 months, 12 days</strong>.
        </p>
      </section>

      <section id="units" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Many Days, Weeks, Months, and Years Old Am I?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use the result format dropdown. Exact Y/M/D is calendar-based; weeks
          and larger clock units derive from the total-day count.
        </p>
      </section>

      <section id="2050" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Old Will I Be in 2050?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Set the calculation date to a day in 2050. Born June 15, 1998 → June
          15, 2050 is exactly 52 years.
        </p>
      </section>

      <section id="1998" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          If You Were Born in 1998, How Old Are You?
        </h2>
        <p className="mt-3 text-muted-foreground">
          It depends on today’s date versus your birthday. Use the calculator
          rather than subtracting years alone.
        </p>
      </section>

      <section id="15-years" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Many Days Are There in 15 Years?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Between 5,478 and 5,479 days typically, depending on leap days in the
          span. Always compute from the two endpoints.
        </p>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Your Exact Age Manually
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Subtract years, then months, then days.</li>
          <li>If days go negative, borrow one month and add that month’s length.</li>
          <li>If months go negative, borrow one year (12 months).</li>
        </ol>
      </section>

      <section id="two-dates" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age Between Two Dates
        </h2>
        <p className="mt-3 text-muted-foreground">
          The later date must be on or after the earlier date. Negative ages are
          rejected with a clear validation message.
        </p>
      </section>

      <section id="months" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age in Months
        </h2>
        <p className="mt-3 text-muted-foreground">
          Completed months = 12×years + months from exact age—not days÷30.
        </p>
      </section>

      <section id="days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age in Days
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count midnights between the dates (UTC date-only). Inclusive mode adds
          one for a closed interval.
        </p>
      </section>

      <section id="leap" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Leap Years Affect Your Age
        </h2>
        <p className="mt-3 text-muted-foreground">
          February 29 exists only in leap years. Total days include that day when
          it falls inside the span. Feb 29 births use March 1 as the observed
          anniversary in non-leap years.
        </p>
      </section>

      <section id="next-bday" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Your Next Birthday
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find the next anniversary on or after the calculation date, then count
          exclusive days until that date.
        </p>
      </section>

      <section id="future" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age on a Future Date
        </h2>
        <p className="mt-3 text-muted-foreground">
          Change Calculate age on. Example: June 15, 1998 → June 15, 2030 = 32
          years.
        </p>
      </section>

      <section id="past" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age on a Past Date
        </h2>
        <p className="mt-3 text-muted-foreground">
          Same controls: June 15, 1998 → June 15, 2020 = 22 years.
        </p>
      </section>

      <section id="completed" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding Calendar Years and Completed Years
        </h2>
        <p className="mt-3 text-muted-foreground">
          Completed years increase on each birthday anniversary. Mid-year ages
          keep leftover months and days.
        </p>
      </section>

      <section id="lived" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Total Days Lived
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use Total days (and optional inclusive end date). Hours/minutes/seconds
          multiply that day count.
        </p>
      </section>

      <section id="weeks" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age in Weeks
        </h2>
        <p className="mt-3 text-muted-foreground">
          Weeks = ⌊total days ÷ 7⌋ with optional remainder days.
        </p>
      </section>

      <section id="hours" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Age in Hours
        </h2>
        <p className="mt-3 text-muted-foreground">
          Hours = total days × 24 under a date-only model (no DST shifts).
        </p>
      </section>

      <section id="age-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...AGE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
