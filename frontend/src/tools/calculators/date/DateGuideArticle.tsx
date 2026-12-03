import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DATE_FAQS } from './content';

export function DateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Date/Duration Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose add/subtract time, duration between dates, or days-only.</li>
          <li>Enter the start date (and end date when comparing).</li>
          <li>Pick Add or Subtract when offsetting.</li>
          <li>Enter years, months, weeks, and/or days as needed.</li>
          <li>Optionally include the end date in total-day counts.</li>
          <li>Read the resulting date or calendar duration.</li>
        </ol>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Days Between Two Dates by Yourself
        </h2>
        <p className="mt-3 text-muted-foreground">
          Identify start and end, count completed years and months with calendar
          borrow, then remaining days. Add leap days when totaling elapsed days.
          Prefer exclusive day counts unless both endpoints should be included.
        </p>
      </section>

      <section id="applications" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Common Applications: When You May Find Yourself Counting Days
        </h2>
        <p className="mt-3 text-muted-foreground">
          People use date math for project deadlines, employment spans, vacations,
          event planning, contracts, subscriptions, school calendars, and personal
          milestones. Pregnancy due-date estimates belong with clinicians—this
          tool only performs calendar arithmetic.
        </p>
      </section>

      <section id="history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The Short History of Conventional Time
        </h2>
        <p className="mt-3 text-muted-foreground">
          Early societies tracked seasons with solar and lunar calendars. The
          Gregorian reform refined leap years to stay aligned with the seasons.
          The seven-day week and shared civil calendars make modern date
          arithmetic possible across borders.
        </p>
      </section>

      <section id="date-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DATE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
