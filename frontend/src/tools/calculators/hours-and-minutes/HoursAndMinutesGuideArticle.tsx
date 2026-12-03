import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HM_FAQS } from './content';

export function HoursAndMinutesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hours and Minutes Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          An hours and minutes calculator adds multiple duration entries—each
          written as whole hours plus minutes—into one combined total. People
          use it for payroll drafts, time tracking, study blocks, project
          estimates, and everyday schedules where clock times are less important
          than how long something took.
        </p>
        <p className="mt-3 text-muted-foreground">
          Instead of juggling carryovers on paper, choose how many rows you need,
          enter hours and minutes in each row, and read the normalized total as
          it updates. A separate Converter accordion turns hours, minutes, and
          decimal hours into related units without changing your row sum.
        </p>
      </section>

      <section id="how-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you calculate hours and minutes?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: add 4 hours 56 minutes and 6 hours 48 minutes.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Add hours: <strong className="text-accent">4 + 6 = 10 hours</strong>.
          </li>
          <li>
            Add minutes:{' '}
            <strong className="text-accent">56 + 48 = 104 minutes</strong>.
          </li>
          <li>
            Convert excess minutes:{' '}
            <strong className="text-accent">
              104 minutes = 1 hour 44 minutes
            </strong>
            .
          </li>
          <li>
            Add the carried hour:{' '}
            <strong className="text-accent">10h + 1h 44m</strong>.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Final result:{' '}
          <strong className="text-accent">11 hours 44 minutes</strong>. The same
          answer appears if you convert each duration to minutes first (296 +
          408 = 704 minutes → 11h 44m). This tool uses that integer-minute path
          so every 60 minutes becomes exactly one hour in the total.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the hours and minutes calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the number of rows (default 3; up to 10).</li>
          <li>Enter hours in each Time row.</li>
          <li>Enter minutes (0–59) in each row.</li>
          <li>The calculator automatically adds all entries.</li>
          <li>Review the read-only Total hours and minutes.</li>
          <li>
            Open Converter when you need decimal hours, total minutes, or
            seconds.
          </li>
          <li>Use Share Result to copy a formatted summary with the page URL.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Reload Calculator restores three empty rows and default converter
          fields. Clear All Changes wipes user entries while keeping the tool on
          the page with a sensible three-row default. Related:{' '}
          <Link
            href="/tools/add-time-calculator"
            className="text-primary hover:underline"
          >
            Add Time Calculator
          </Link>{' '}
          (hours, minutes, and seconds) and{' '}
          <Link
            href="/tools/hours-calculator"
            className="text-primary hover:underline"
          >
            Hours Calculator
          </Link>
          .
        </p>
      </section>

      <section id="hours-minutes-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
