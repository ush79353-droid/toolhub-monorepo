import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BD_FAQS } from './content';

export function BirthdayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="glance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Birthday Calculator: At a Glance
        </h2>
        <p className="mt-3 text-muted-foreground">
          This tool measures chronological age from a date of birth to an as-of
          date, shows completed years/months/days, totals in weeks and days, and
          counts down to the next birthday. Optional birth-time precision adds
          hour/minute/second elapsed totals using a documented local-clock rule.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Exact calendar age (not milliseconds ÷ year).</li>
          <li>Next birthday date and day count.</li>
          <li>Unit selector for the primary age display.</li>
          <li>Feb 29 births observe Feb 28 in non-leap years.</li>
        </ul>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Birthday Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter your date of birth.</li>
          <li>Select the as-of (reference) date—defaults to today.</li>
          <li>Optionally enable hours/minutes and enter birth time.</li>
          <li>Choose the preferred age output unit.</li>
          <li>Review exact age and totals.</li>
          <li>Check the next birthday and countdown.</li>
          <li>Share, reload, or clear as needed.</li>
        </ol>
      </section>

      <section id="other-ways" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other Ways to Use a Date of Birth Calculator
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Current age as of today.</li>
          <li>Age on a historical date.</li>
          <li>Projected age on a future date.</li>
          <li>Age in days, weeks, or months.</li>
          <li>Next birthday planning and day countdowns.</li>
        </ul>
      </section>

      <section id="when-born" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">When Was I Born?</h2>
        <p className="mt-3 text-muted-foreground">
          If you know your age on a known date, you can estimate birthdate by
          subtracting that age. Month lengths vary, so treat reverse estimates as
          approximate unless you also know the exact day.
        </p>
      </section>

      <section id="14th" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When Was My 14th Birthday?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add 14 to the birth year and keep the month and day (applying the Feb
          29 → Feb 28 rule when needed). Example: born 15 January 2000 → 14th
          birthday on 15 January 2014.
        </p>
      </section>

      <section id="10000" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When Was I 10,000 Days Old?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add 10,000 calendar days to the birthdate (exclusive day counting).
          Leap days in the span are included automatically when you walk the
          calendar forward day by day.
        </p>
      </section>

      <section id="100" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          When Will I Be 100 Years Old?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Your 100th birthday is birth year + 100 on the observed anniversary
          date. Leap-day births use February 28 if that target year is not a leap
          year.
        </p>
      </section>

      <section id="22nd" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Long Would I Have to Live to See the First Day of the 22nd Century?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The first day of the 22nd century in the Common Era calendar is 1
          January 2101. Compare that date with your birthdate using the same
          age engine to see how old you would be—or how many years remain from
          today.
        </p>
      </section>

      <section id="ancient" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The Ancient Roots of Birthday Traditions
        </h2>
        <p className="mt-3 text-muted-foreground">
          Birthday customs developed alongside calendars that tracked solar and
          lunar cycles. Celebrations of a birth anniversary appear in many
          cultures with different foods, gifts, and rituals. Modern fixed-date
          birthdays depend on civil calendars; older systems sometimes marked
          age by seasons or festivals instead of a single annual day. Treat
          historical summaries as context—practices varied widely by place and
          era.
        </p>
      </section>

      <section id="bd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
