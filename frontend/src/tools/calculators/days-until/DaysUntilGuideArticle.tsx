import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DAYS_UNTIL_FAQS } from './content';

export function DaysUntilGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Days Until Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Count the calendar days until a future event—birthdays, exams,
          retirement, holidays, parties, or personal goals. Enter a From date
          and a To date; the tool returns the exclusive day difference
          automatically.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the days until calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your From date (where counting starts).</li>
          <li>Select your To date (the event or finish date).</li>
          <li>Read the automatic day difference.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          <strong className="font-medium text-accent">Remember:</strong> The
          result is an exclusive calendar-day count (To − From). The starting
          day is not added again.
        </div>
        <p className="mt-3 text-muted-foreground">
          Example — January 2, 2024 to May 2, 2024:
        </p>
        <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`From: January 2, 2024
To:   May 2, 2024
Exclusive days = 121`}
        </pre>
      </section>

      <section id="count-days" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Let&apos;s count the days until a final date
        </h2>
        <p className="mt-3 text-muted-foreground">
          Planning a surprise birthday party on September 30, starting from
          September 2:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
{`From: September 2
To:   September 30
Result = 28 days`}
        </pre>
        <p className="mt-3 text-muted-foreground">
          Enter your own dates to countdown to any occasion.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Additional time and event countdown calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/countdown-calculator"
              className="text-primary hover:underline"
            >
              Countdown Calculator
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
              href="/tools/days-between-dates-calculator"
              className="text-primary hover:underline"
            >
              Days Between Dates Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DAYS_UNTIL_FAQS]} />
        </div>
      </section>
    </article>
  );
}
