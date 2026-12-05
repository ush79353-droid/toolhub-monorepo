import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RETIREMENT_COUNTDOWN_FAQS } from './content';

export function RetirementCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Retirement Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Retirement Countdown Calculator helps you see how much time
          remains until a planned retirement date. Use it for retirement
          planning checkpoints—remaining years, months, days, hours, and
          minutes—so you can organize personal financial preparation around a
          clear timeline. Enter any starting date and a target retirement date;
          the calculator returns a calendar-aware countdown.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the retirement countdown calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter or confirm today’s date in the From field.</li>
          <li>Select your planned retirement date in the To field.</li>
          <li>Choose the appropriate time if necessary.</li>
          <li>The calculator automatically calculates the remaining time.</li>
          <li>Review your retirement countdown.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: starting date August 31, 2026 and retirement date October 31,
          2033. The calculator determines the remaining time using actual
          calendar dates (years/months/days via exact-age borrow, plus hours,
          minutes, and seconds from the timestamp span)—not a fixed 30-day month
          or 365-day year shortcut.
        </p>
      </section>

      <section id="how-to-plan" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to plan your retirement
        </h2>
        <p className="mt-3 text-muted-foreground">
          A countdown is a timeline aid, not a financial plan. Common planning
          areas include a financial assessment of income and expenses, budgeting
          for retirement living costs, investment planning aligned with your risk
          tolerance, understanding government benefits and pension eligibility,
          healthcare coverage, and estate planning. Estimate your retirement
          date, then use the remaining years and months here to organize
          preparation milestones. This tool does not give personalized financial
          advice or promise investment returns—consult a qualified professional
          for decisions that affect your savings.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate the remaining days until my retirement?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the starting date.</li>
          <li>Select the retirement date.</li>
          <li>Calculate the calendar-year difference.</li>
          <li>Determine the remaining months and days.</li>
          <li>Calculate the total remaining time (including hours and below).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Worked example: October 31, 2023 → October 31, 2033 is exactly ten
          calendar years (0 months, 0 leftover calendar days on the exact-age
          breakdown). The absolute day count across that decade depends on how
          many leap days fall in the span—calendar years and raw day totals are
          related but not interchangeable.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Tools similar to our retirement planning calculator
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
              href="/tools/birthday-countdown-calculator"
              className="text-primary hover:underline"
            >
              Birthday Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pregnancy-countdown-calculator"
              className="text-primary hover:underline"
            >
              Pregnancy Countdown Calculator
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
              href="/tools/hour-countdown-calculator"
              className="text-primary hover:underline"
            >
              Hour Countdown Calculator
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
              href="/tools/days-until-calculator"
              className="text-primary hover:underline"
            >
              Days Until Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/day-counter"
              className="text-primary hover:underline"
            >
              Day Counter
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...RETIREMENT_COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
