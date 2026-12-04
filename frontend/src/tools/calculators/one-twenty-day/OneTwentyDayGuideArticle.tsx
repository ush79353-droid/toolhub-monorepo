import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ONE_TWENTY_DAY_FAQS } from './content';

export function OneTwentyDayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          120 Day Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find the calendar date 120 days before or after a chosen day—or change
          the duration and unit. Useful for project milestones, academic
          schedules, event prep, and personal planning. Supports forward and
          reverse calculation with inclusive or exclusive counting.
        </p>
        <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          Think you&apos;ve mastered date counting? Explore our day calculators
          and put your skills to the test.
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the 120 day calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the time duration (default 120).</li>
          <li>Keep days, or switch to weeks, months, or years.</li>
          <li>Select the starting date in From.</li>
          <li>Or set To to calculate backward and fill From.</li>
          <li>Optionally check Include start date for inclusive counting.</li>
          <li>Read the Result date and summary.</li>
        </ol>
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-muted-foreground">
          By default the starting date is not counted as day one (exclusive
          counting).
        </div>
        <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-muted-foreground">
          Reverse calculation: edit the To field to find the From date that is
          the chosen duration earlier.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate 120 days from a date
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Pick your starting date.</li>
          <li>Count 120 calendar days forward (exclusive) or 119 (inclusive).</li>
          <li>Account for months with 28–31 days.</li>
          <li>Include February 29 when a leap day falls in the span.</li>
          <li>Apply inclusive vs exclusive rules consistently.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Example:</strong> From March 1, 2023 —
          exclusive 120 days lands on June 29, 2023; inclusive lands on June 28,
          2023. Manual month tallying is easy to get wrong; the engine uses UTC
          civil dates so local DST cannot shift the day count.
        </p>
      </section>

      <section id="related-day-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other day counting calculators of similar nature
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link href="/tools/day-counter" className="text-primary hover:underline">
              Day Counter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-calculator"
              className="text-primary hover:underline"
            >
              Date Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/calendar-calculator"
              className="text-primary hover:underline"
            >
              Calendar Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/date-to-date-calculator"
              className="text-primary hover:underline"
            >
              Date To Date Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/100-day-calculator"
              className="text-primary hover:underline"
            >
              100 Day Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ONE_TWENTY_DAY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
