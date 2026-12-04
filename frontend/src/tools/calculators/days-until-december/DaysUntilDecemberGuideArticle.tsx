import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_UNTIL_DECEMBER_FAQS } from './content';

export function DaysUntilDecemberGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days Until December Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count the calendar days remaining until the next December 1—useful for
          winter holidays, Christmas planning, year-end exams, vacations, and
          personal milestones. Pick a From date; the countdown updates
          automatically.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the days until December calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your start date with the calendar.</li>
          <li>The calculator chooses the next December 1.</li>
          <li>It calculates the exclusive day difference.</li>
          <li>Read the countdown under the input.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example — October 1, 2023 to December 1, 2023:
        </p>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`From:   October 1, 2023
Target: December 1, 2023
Exclusive days = 61`}
        </pre>
      </section>

      <section id="benefits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Benefits of using days until December calculator
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-accent">
              Countdown to winter holidays:
            </strong>{' '}
            Track how soon December celebrations begin.
          </li>
          <li>
            <strong className="font-medium text-accent">Vacation planning:</strong>{' '}
            See remaining days before winter time off.
          </li>
          <li>
            <strong className="font-medium text-accent">
              Educational milestones:
            </strong>{' '}
            Prepare for December exams and academic deadlines.
          </li>
          <li>
            <strong className="font-medium text-accent">Festival planning:</strong>{' '}
            Organize Christmas, New Year&apos;s Eve, and other year-end events.
          </li>
        </ul>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate how many days until December manually
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the starting date.</li>
          <li>Count remaining days in the starting month after that date.</li>
          <li>Add complete intervening months.</li>
          <li>Stop at December 1 (exclusive end).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          October 1 → December 1: from Oct 1 to Dec 1 is an exclusive span of 61
          calendar days (October contributes 30 day-steps after the 1st through
          the 31st, plus November&apos;s 30 days, totaling 61). The calculator
          uses the same exclusive convention.
        </p>
      </section>

      <section id="december" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is December known for?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-accent">
              Holidays and celebrations:
            </strong>{' '}
            Christmas and other cultural or religious observances.
          </li>
          <li>
            <strong className="font-medium text-accent">New Year&apos;s Eve:</strong>{' '}
            Closing the calendar year.
          </li>
          <li>
            <strong className="font-medium text-accent">Seasonal activities:</strong>{' '}
            Festive gatherings and, in many regions, winter recreation (not
            every country has winter in December).
          </li>
          <li>
            <strong className="font-medium text-accent">
              Reflecting and planning:
            </strong>{' '}
            Reviewing the year and setting goals for the next.
          </li>
        </ul>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other amazing calculators to help you plan your events
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/days-until-calculator"
              className="text-primary hover:underline"
            >
              Days Until Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/day-countdown-calculator"
              className="text-primary hover:underline"
            >
              Day Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-countdown-calculator"
              className="text-primary hover:underline"
            >
              Date Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/calendar-countdown-calculator"
              className="text-primary hover:underline"
            >
              Calendar Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/birthday-countdown-calculator"
              className="text-primary hover:underline"
            >
              Birthday Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/countdown-calculator"
              className="text-primary hover:underline"
            >
              Countdown Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Month-specific or holiday-named countdown tools are linked only when
          those catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAYS_UNTIL_DECEMBER_FAQS]} />
        </div>
      </section>
    </article>
  );
}
