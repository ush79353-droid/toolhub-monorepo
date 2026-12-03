import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CAL_FAQS } from './content';

export function CalendarGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="overview" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calendar Calculator: Overview
        </h2>
        <p className="mt-3 text-muted-foreground">
          A calendar calculator performs date arithmetic: move forward or
          backward by years, months, weeks, and days. Use it for deadlines,
          reminders, planning milestones, and exploring how the Gregorian
          calendar handles leap days and month lengths.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Calendar Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the starting date.</li>
          <li>Choose Add or Subtract.</li>
          <li>Enter years, months, weeks, and/or days (whole numbers ≥ 0).</li>
          <li>Review the calculated end date, weekday, and day difference.</li>
        </ol>
      </section>

      <section id="add-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Add Days to a Date Using the Calendar Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Adding 7, 30, 90, 100, or 365 days moves the calendar by exact day
          counts. Adding 365 days is not always identical to adding one calendar
          year when a leap day sits in between—or when you intend month-aligned
          anniversaries (use Years instead).
        </p>
      </section>

      <section id="subtract" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Subtract Days From a Date: Time Subtraction Example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Subtract applies the same unit order in reverse. Example: from 5 April
          2027, subtract 1 year, 2 months, 3 weeks, and 5 days to recover 10
          January 2026 under this engine’s rules.
        </p>
      </section>

      <section id="how-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How the Calendar Date Calculator Works
        </h2>
        <p className="mt-3 text-muted-foreground">
          Years and months use calendar fields with end-of-month clamping. Weeks
          equal seven days; days are exact. Order matters: years, then months,
          then weeks, then days. That is why adding one month differs from
          adding 30 days.
        </p>
      </section>

      <section id="gregorian" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The History of the Gregorian Calendar
        </h2>
        <p className="mt-3 text-muted-foreground">
          Introduced in 1582 to correct seasonal drift in the Julian calendar,
          the Gregorian system refined leap-year rules (century years leap only
          if divisible by 400). Most of the world now uses it for civil dating;
          adoption dates differed by country.
        </p>
      </section>

      <section id="timekeeping" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The History of Timekeeping Devices
        </h2>
        <p className="mt-3 text-muted-foreground">
          Humans tracked time with sundials and water clocks, then hourglasses,
          mechanical and pendulum clocks, quartz oscillators, and atomic clocks.
          Calendars organize days; clocks divide the day—together they support
          modern scheduling and date calculation.
        </p>
      </section>

      <section id="cal-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CAL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
