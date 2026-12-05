import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BIZ_FAQS } from './content';

export function BusinessDaysGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="overview" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Business Days Calculator: Overview
        </h2>
        <p className="mt-3 text-muted-foreground">
          Business days are the working days inside a date range after applying
          weekend rules and optional holiday exclusions. Calendar days count
          every date; business days filter those dates. Use this tool for
          project timelines, SLA windows, and planning—always confirm against
          your local holiday calendar.
        </p>
      </section>

      <section id="duration" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Find the Duration Between Dates
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the start date (always included).</li>
          <li>Enter the end date.</li>
          <li>Decide whether to include the end date.</li>
          <li>Select all-days, exclude weekends, or exclude Sundays only.</li>
          <li>Add holidays if needed (up to 50).</li>
          <li>Review total business days and the breakdown.</li>
        </ol>
      </section>

      <section id="how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Business Days
        </h2>
        <p className="mt-3 text-muted-foreground">
          Walk each calendar day from start through the inclusive/exclusive end
          rule. Keep the day if it matches the mode (Mon–Sun, Mon–Fri, or
          Mon–Sat). Then remove unique in-range holidays that would still have
          counted. Example: Mon 1 Dec–Sun 7 Dec 2025, exclude weekends,
          inclusive → 5 business days; adding Wednesday as a holiday → 4.
        </p>
      </section>

      <section id="sundays" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Working Days, Excluding Only Sundays
        </h2>
        <p className="mt-3 text-muted-foreground">
          Some schedules treat Saturday as a normal workday. Choose “Exclude
          only Sundays.” In the Dec 1–7 2025 inclusive example that yields 6
          working days (Saturday kept, Sunday removed) before holidays.
        </p>
      </section>

      <section id="holidays" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Find Business Days Between Dates, Excluding Other Holidays
        </h2>
        <p className="mt-3 text-muted-foreground">
          Public, company, or personal non-working dates can be listed as
          holidays. Each unique date is applied at most once, only inside the
          selected range, and only if the day would otherwise be a business day.
          A Saturday holiday under “exclude weekends” does not subtract twice.
        </p>
      </section>

      <section id="biz-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BIZ_FAQS]} />
        </div>
      </section>
    </article>
  );
}
