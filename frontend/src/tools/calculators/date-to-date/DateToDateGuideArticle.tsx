import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DTD_FAQS } from './content';

export function DateToDateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Date To Date Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the starting date.</li>
          <li>Choose the ending date.</li>
          <li>Optionally check Include end date for inclusive day totals.</li>
          <li>Review completed years between the dates.</li>
          <li>Review remaining complete months.</li>
          <li>Review leftover days after years and months.</li>
          <li>Expand More data for totals, weekdays, hours, and leap days.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: January 1, 2026 to July 13, 2027 is 1 year, 6 months, and 12
          days with 558 exclusive calendar days (559 if the end date is
          included).
        </p>
      </section>

      <section id="day-count" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Day Count Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Elapsed days use date-only UTC serial differences so time zones do not
          shift the count. Exclusive mode answers “how many midnights pass
          between these dates?” Inclusive mode answers “how many calendar days
          does this range cover if both endpoints count?” Leap years change
          totals whenever February 29 falls inside the counted interval.
        </p>
        <p className="mt-3 text-muted-foreground">
          People use day counts for anniversaries, project deadlines, employment
          spans, holidays, vacations, business schedules, and academic terms.
          For weekend-aware planning, try the{' '}
          <Link
            href="/tools/business-days-calculator"
            className="text-primary hover:underline"
          >
            Business Days Calculator
          </Link>
          . For add/subtract date math, see the{' '}
          <Link
            href="/tools/date-calculator"
            className="text-primary hover:underline"
          >
            Date Calculator
          </Link>
          .
        </p>
      </section>

      <section id="year-to-date" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Year to Date Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Completed calendar years advance only after the anniversary of the
          start month and day. Partial years appear as leftover months and days.
          Leap years matter when the span crosses February 29 or when month-end
          borrowing touches late February.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example: March 15, 2020 to March 15, 2025 is exactly five completed
          years. March 15, 2020 to March 14, 2025 is four years, eleven months,
          and about thirty days depending on the borrow path—never a fixed
          “5 × 365” shortcut.
        </p>
        <aside className="mt-4 rounded-xl border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
          <p className="font-semibold text-accent">Did you know?</p>
          <p className="mt-1">
            Different calendar systems can label the same astronomical day with
            different year numbers. This tool uses the Gregorian civil calendar
            common in international business and most national civil dating.
          </p>
        </aside>
      </section>

      <section id="curiosities" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Between Dates: Curiosities About Time
        </h2>
        <p className="mt-3 text-muted-foreground">
          Civil calendars evolved to keep festivals and seasons aligned. The
          Julian calendar introduced a regular leap day every four years; over
          centuries that rule over-corrected relative to the tropical year. The
          Gregorian reform refined century leap rules and adjusted civil dates
          so equinoxes would stay near familiar calendar days.
        </p>
        <p className="mt-3 text-muted-foreground">
          Adoption happened country by country, so historical documents can
          skip or rename days during reform transitions. Modern date-to-date
          tools usually assume a continuous Gregorian proleptic calendar for
          arithmetic convenience. Calendar days are civil labels; elapsed clock
          time additionally depends on time zones and daylight-saving rules,
          which this date-only calculator deliberately omits.
        </p>
      </section>

      <section id="dtd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DTD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
