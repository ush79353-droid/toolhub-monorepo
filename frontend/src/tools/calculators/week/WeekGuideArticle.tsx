import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WEEK_FAQS } from './content';

export function WeekGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Week Calculator</h2>
        <p className="mt-3 text-muted-foreground">
          Find how many complete seven-day weeks (and leftover days) separate two
          calendar dates. Elapsed days exclude the starting day—so January 1 to
          January 8 is seven days, not eight. Related:{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          ,{' '}
          <Link
            href="/tools/month-calculator"
            className="text-primary hover:underline"
          >
            Month Calculator
          </Link>
          .
        </p>
      </section>

      <section id="count-weeks" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I count weeks between dates?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Count exclusive elapsed calendar days D between the dates.</li>
          <li>Divide by seven and take the floor for complete weeks.</li>
          <li>Remaining days are D − 7×W.</li>
        </ol>
        <div className="mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p>
            W = ⌊D / 7⌋
          </p>
          <p>
            R = D − (W × 7)
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example A: Jan 1 → Jan 22, 2026 → D = 21 →{' '}
          <strong className="text-accent">3 weeks</strong>. Example B: Jan 1 →
          Jan 24, 2026 → D = 23 →{' '}
          <strong className="text-accent">3 weeks and 2 days</strong>.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the number of weeks calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the starting day.</li>
          <li>Enter the last day (on or after the starting day).</li>
          <li>Read the automatic complete-week count and remaining days.</li>
          <li>Optionally note the labeled ISO week of each date (separate from elapsed weeks).</li>
        </ol>
      </section>

      <section id="iso-8601" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          ISO 8601 week numbers
        </h2>
        <p className="mt-3 text-muted-foreground">
          Under ISO 8601, weeks begin on Monday. Week 1 is the week containing
          January 4 (equivalently, the first week with a Thursday in the new
          year). An ISO week-year may have 52 or 53 weeks, and week 1 can start
          in the previous December—for example, week 1 of 2025 begins Monday,
          December 30, 2024; week 1 of 2026 begins Monday, December 29, 2025.
          Elapsed weeks between two dates are a different question from “what
          ISO week number is this date?”
        </p>
      </section>

      <section id="week-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...WEEK_FAQS]} />
        </div>
      </section>
    </article>
  );
}
