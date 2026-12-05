import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FORTY_FIVE_DAY_FAQS } from './content';

export function FortyFiveDayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          45 Day Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find dates 45 days before or after a selected day—or measure the span
          between two dates. Useful for project planning, short-term goals,
          appointment scheduling, temporary permits, application waiting
          periods, and personal milestones. Official deadlines may use their own
          counting rules; verify critical dates independently.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">45 day calculator</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Keep Time between at 45 days, or change the duration/unit.</li>
          <li>Select a From date for a forward calculation.</li>
          <li>Or select a To date to calculate backward.</li>
          <li>Enter both dates to compare their span to the selected duration.</li>
          <li>Toggle Include end date if you need inclusive counting.</li>
        </ol>
        <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          By default the ending date is excluded (elapsed days = To − From).
          Checking Include end date counts both endpoints.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate 45 days from now
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pick a starting date, add 45 exclusive calendar days, and account for
          month lengths. Example: December 20, 2024 + 45 exclusive days lands on
          February 3, 2025. June 4, 2026 + 45 exclusive days continues through
          June&apos;s remaining days into July—use the calculator for the exact
          To date rather than estimating by hand.
        </p>
      </section>

      <section id="practical-uses" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Practical uses of a 45 day calculator
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Project and milestone deadlines</li>
          <li>Waiting periods and follow-up windows</li>
          <li>Event and appointment planning</li>
          <li>Temporary permits and application timelines</li>
          <li>Short-term personal or wellness goals</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          This tool does not give medical or legal advice. Agencies and
          contracts may define day counts differently (business days, inclusive
          filing rules, etc.).
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Our other similar day counting tools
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
          <FAQAccordion faqs={[...FORTY_FIVE_DAY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
