import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SIX_MONTH_FAQS } from './content';

export function SixMonthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          6 Month Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find dates six calendar months before or after a selected day—or
          measure the span between two dates. Useful for project planning,
          subscriptions, contracts, financial checkpoints, appointments, travel,
          and personal milestones. Official periods may use different rules;
          verify critical dates independently.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate what date is 6 months from today
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the initial From date.</li>
          <li>Keep Time between at 6 months (or change it).</li>
          <li>Read the calculated To date.</li>
          <li>
            Optionally enable Include end date for inclusive day-span
            interpretation.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Example:</strong> June 26, 2025 + 6
          calendar months = December 26, 2025. Six months is not a fixed 180-day
          count.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the 6 month calculator work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Forward mode adds calendar months with end-of-month clamping. Reverse
          mode subtracts the same way. When both dates are entered for
          comparison, the tool reports calendar months, remaining days, and
          whether the span matches your selected duration—without overwriting
          either date. Change Time between from 6 months to 2 months (or any
          positive whole number) for custom intervals. Optional Working time and
          Custom time panels tally weekdays and exclusions on the resulting day
          span; they do not redefine calendar months as business months.
        </p>
      </section>

      <section id="similar-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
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
              href="/tools/60-day-calculator"
              className="text-primary hover:underline"
            >
              60 Day Calculator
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
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SIX_MONTH_FAQS]} />
        </div>
      </section>
    </article>
  );
}
