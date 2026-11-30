import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DEADLINE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function DeadlineGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Deadline?
      </h2>
      <p className={p}>
        A deadline is a target calendar date by which something must be
        finished, filed, paid, or delivered. Counting rules—calendar vs
        business days, whether the start day counts, and weekend or holiday
        adjustments—change which date that target becomes.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Deadline Calculator
      </h2>
      <p className={p}>
        Pick a mode (calculate deadline, days between dates, or find start
        date), enter dates and duration, choose Before or After, then refine
        with business days, custom weekends, holidays, and optional
        adjustments under Advanced counting rules.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate a Deadline
      </h2>
      <p className={p}>
        In calendar-day mode with the start date excluded: Deadline = Start ±
        N days (or weeks/months/years). Example: November 30, 2026 + 30 days →
        December 30, 2026.
      </p>

      <h2 id="before-after" className={h2}>
        Before vs After Date Calculations
      </h2>
      <p className={p}>
        After moves forward from the start; Before moves backward. The same
        include/exclude and business-day rules apply in both directions.
      </p>

      <h2 id="cal-vs-biz" className={h2}>
        Calendar Days vs Business Days
      </h2>
      <p className={p}>
        Calendar days include Saturdays and Sundays. Business days skip your
        selected non-working weekdays and any custom holidays you list.
      </p>

      <h2 id="count-biz" className={h2}>
        How to Count Business Days
      </h2>
      <p className={p}>
        The engine walks one calendar day at a time and increments the count
        only on working days. Friday, December 4, 2026 + 3 business days
        (Sat/Sun weekend, start excluded) lands on Wednesday, December 9,
        2026.
      </p>

      <h2 id="exclude-weekends" className={h2}>
        How to Exclude Weekends
      </h2>
      <p className={p}>
        Default non-working days are Saturday and Sunday. Toggle other weekdays
        when a region uses a different weekend (for example Friday–Saturday).
      </p>

      <h2 id="exclude-holidays" className={h2}>
        How to Exclude Public Holidays
      </h2>
      <p className={p}>
        Add specific holiday dates under Advanced. Holidays that already fall
        on weekends are not counted twice. Country calendars are not invented
        here—enter only dates you can verify.
      </p>

      <h2 id="start-counted" className={h2}>
        Should the Start Date Be Counted?
      </h2>
      <p className={p}>
        Many everyday and legal-style counts exclude the start date (default).
        Including the start treats it as day 1 when it is an eligible day.
        December 1 + 5 calendar days → December 6 (exclude) or December 5
        (include). Zero duration always returns the start date.
      </p>

      <h2 id="30-days" className={h2}>
        How to Calculate a Deadline 30 Days From Today
      </h2>
      <p className={p}>
        Use today’s date, duration 30, unit Days, direction After, start
        excluded. Swap to business days if your process skips weekends and
        holidays.
      </p>

      <h2 id="90-days" className={h2}>
        How to Calculate a Deadline 90 Days From Today
      </h2>
      <p className={p}>
        Same workflow with duration 90. For 90 business days, select Business
        days and configure weekends/holidays first.
      </p>

      <h2 id="days-between" className={h2}>
        How to Count Days Between Dates
      </h2>
      <p className={p}>
        Days between dates mode reports |end − start| in calendar days plus
        business days counted in the half-open interval (start, end], along
        with whole weeks and remainder days.
      </p>

      <h2 id="filing" className={h2}>
        How to Calculate a Filing Deadline
      </h2>
      <p className={p}>
        Configure the counting convention that matches your instructions, then
        verify against the governing rule and official calendar. This
        calculator does not apply court rules automatically.
      </p>

      <h2 id="weekend-adj" className={h2}>
        Weekend Deadline Adjustments
      </h2>
      <p className={p}>
        If a calculated date falls on a weekend, you may leave it unchanged or
        move to the next or previous business day. Example: Saturday, December
        12, 2026 with “next business day” → Monday, December 14, 2026.
      </p>

      <h2 id="holiday-adj" className={h2}>
        Holiday Deadline Adjustments
      </h2>
      <p className={p}>
        When adjustment is enabled, holidays are treated like other
        non-working days—the walk continues until an eligible business day is
        found. Both the original and adjusted dates are shown.
      </p>

      <h2 id="legal" className={h2}>
        Legal Deadline Counting Conventions
      </h2>
      <p className={p}>
        Legal deadlines vary by jurisdiction, court, filing type, procedural
        rule, and method of service. Options here are configurable
        conventions, not universal law. Always verify official requirements.
      </p>

      <h2 id="months-years" className={h2}>
        How Months and Years Are Counted
      </h2>
      <p className={p}>
        Months and years use real calendar months/years—not fixed 30-day or
        365-day blocks. End-of-month dates clamp to the last valid day of the
        target month (January 31 + 1 month → February 28 or 29).
      </p>

      <h2 id="leap" className={h2}>
        Leap Years and Deadline Calculations
      </h2>
      <p className={p}>
        February 29 exists only in leap years. February 29, 2028 + 1 year →
        February 28, 2029 under clamp-to-last-valid-day.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Deadline Calculation Mistakes
      </h2>
      <p className={p}>
        Mixing calendar and business days, forgetting whether the start day
        counts, assuming every country shares the same weekend, inventing
        holiday lists, or treating UTC midnight timestamps as local calendar
        dates.
      </p>

      <h2 id="tips" className={h2}>
        Deadline Planning Tips
      </h2>
      <p className={p}>
        Build buffer before hard cutoffs, confirm the counting convention in
        writing, exclude verified holidays, and re-check after any schedule
        change. Use the countdown and status indicators as planning aids—not
        legal advice.
      </p>

      <h2 id="dl-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...DEADLINE_FAQS]} />
      </div>
    </article>
  );
}
