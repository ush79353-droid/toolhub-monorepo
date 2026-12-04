import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SIXTY_DAY_FAQS } from './content';

export function SixtyDayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          60 Day Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find dates 60 days before or after a selected day—or measure the span
          between two dates. Useful for quarterly-style planning, project
          waiting periods, work and vacation schedules, temporary licenses,
          appointments, and personal milestones. Official deadlines may use
          their own counting rules; verify critical dates independently.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">60 day calculator</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Keep Time between at 60 days, or change the duration/unit.</li>
          <li>Select a From date for a forward calculation.</li>
          <li>Or select a To date to calculate backward.</li>
          <li>
            Enter both dates to compare their span to the selected duration.
          </li>
          <li>Toggle Include end date if you need inclusive counting.</li>
        </ol>
        <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          By default the ending date is excluded (elapsed days = To − From).
          Checking Include end date counts both endpoints.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate 60 days from any date
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pick a starting date, add 60 exclusive calendar days, and account for
          month lengths. Example: July 1, 2025 has 30 days remaining in July
          after the start day is treated as day 0; the remaining 30 days fall in
          August, so exclusive 60 days lands on August 30, 2025. February and
          leap years change spans that cross late winter—use the calculator
          rather than estimating by hand.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Additional day counting calculators designed for similar tasks
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/day-counter"
              className="text-primary hover:underline"
            >
              Day Counter
            </Link>
          </li>
          <li>
            <Link
              href="/tools/30-day-calculator"
              className="text-primary hover:underline"
            >
              30 Day Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/45-day-calculator"
              className="text-primary hover:underline"
            >
              45 Day Calculator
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
          <li>
            <Link
              href="/tools/120-day-calculator"
              className="text-primary hover:underline"
            >
              120 Day Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/180-day-calculator"
              className="text-primary hover:underline"
            >
              180 Day Calculator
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
              href="/tools/date-to-date-calculator"
              className="text-primary hover:underline"
            >
              Date to Date Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SIXTY_DAY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
