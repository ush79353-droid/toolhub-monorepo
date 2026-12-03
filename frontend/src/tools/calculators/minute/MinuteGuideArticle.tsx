import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MN_FAQS } from './content';

export function MinuteGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Minute Calculator</h2>
        <p className="mt-3 text-muted-foreground">
          A minute is 60 seconds; an hour is 60 minutes. This calculator converts
          among seconds, minutes, hours, days, weeks, and average months/years,
          and can add multiple hour–minute–second durations into one normalized
          total.
        </p>
      </section>

      <section id="how-long" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How long is a minute and where does it come from?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Civil time divides the day into 24 hours, each hour into 60 minutes,
          and each minute into 60 seconds—a sexagesimal structure inherited from
          long-standing astronomical and timekeeping practice. Modern metrology
          defines the second independently; minutes and hours remain convenient
          multiples for everyday measurement.
        </p>
      </section>

      <section id="converter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Minutes converter and other units of time
        </h2>
        <p className="mt-3 text-muted-foreground">
          All conversions use seconds as the canonical unit:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 font-mono text-sm text-accent">
          <li>Minutes = Seconds ÷ 60</li>
          <li>Minutes = Hours × 60</li>
          <li>Minutes = Days × 1,440</li>
          <li>Minutes = Weeks × 10,080</li>
          <li>Minutes ≈ Months × 43,829.1 (average)</li>
          <li>Minutes ≈ Years × 525,949.2 (average)</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Average month/year lengths follow ≈30.436875-day months and
          ≈365.2425-day years. They are not calendar month or year intervals—
          use date tools for exact calendar spans.
        </p>
      </section>

      <section id="using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using the minute calculator to measure time in minutes and other units
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Converting time or Adding time.</li>
          <li>
            In converting mode, edit minutes or any other unit; all fields sync.
          </li>
          <li>
            In adding mode, enter HMS on each row and add/remove rows as needed.
          </li>
          <li>Read the primary result and secondary unit totals.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/hours-and-minutes-calculator"
            className="text-primary hover:underline"
          >
            Hours and Minutes Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/hours-calculator"
            className="text-primary hover:underline"
          >
            Hours Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/add-time-calculator"
            className="text-primary hover:underline"
          >
            Add Time Calculator
          </Link>
          .
        </p>
      </section>

      <section id="minute-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
