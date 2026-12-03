import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HOURS_FAQS } from './content';

export function HoursGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="add-hours" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Add Hours Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pick a start time, enter hours and minutes (decimals allowed), and get
          the resulting clock time. Crossing midnight advances the day count so
          AM/PM transitions stay consistent.
        </p>
      </section>

      <section id="converter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Hour Converter</h2>
        <p className="mt-3 text-muted-foreground">
          Convert among decimal hours, minutes, seconds, days, and hours+minutes.
          Example: 2.75 hours = 2 hours 45 minutes; 2 hours 30 minutes = 2.5
          decimal hours.
        </p>
      </section>

      <section id="between" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate Hours Between Two Times
        </h2>
        <p className="mt-3 text-muted-foreground">
          Duration = end − start in minutes from midnight. Overnight mode treats
          end-before-start as the next day (e.g., 10:00 PM → 6:00 AM = 8 hours).
          Results show hours/minutes, decimal hours, and total minutes.
        </p>
      </section>

      <section id="timecard" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Card Hour Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter start, end, and break minutes for each weekday. Disabled days
          contribute zero. Weekly total is the sum of net daily minutes. For
          richer timesheets see the{' '}
          <Link
            href="/tools/time-card-calculator"
            className="text-primary hover:underline"
          >
            Time Card Calculator
          </Link>
          . Overtime law is jurisdiction-specific—this tool only totals hours.
        </p>
      </section>

      <section id="from-now" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hours From Now Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use Add hours with your current clock time, or run the Timer mode to
          measure elapsed time with pause/resume. Related:{' '}
          <Link
            href="/tools/add-time-calculator"
            className="text-primary hover:underline"
          >
            Add Time Calculator
          </Link>{' '}
          for summing multiple HMS rows.
        </p>
      </section>

      <section id="hours-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HOURS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
