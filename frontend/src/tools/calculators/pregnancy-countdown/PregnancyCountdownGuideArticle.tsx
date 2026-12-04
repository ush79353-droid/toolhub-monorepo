import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PC_FAQS } from './content';

export function PregnancyCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section className="scroll-mt-28">
        <p className="text-muted-foreground">
          A pregnancy countdown calculator estimates how many calendar days
          remain until an expected due date and how far along a conventional
          40-week timeline may be. Dating commonly starts from the first day of
          the last menstrual period (LMP) and adds 280 days. Estimates are not
          exact predictions of delivery and are not a diagnostic or medical
          tool.
        </p>
      </section>

      <section id="expectations" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Expectations, attitudes and the experience of childbirth
        </h2>
        <p className="mt-3 text-muted-foreground">
          Expectations about childbirth—timing, pain, support, and recovery—can
          shape how people prepare and how they interpret uncertainty. Realistic
          expectations leave room for variation: estimated due dates are
          averages, not appointments with labor. Supportive environments, clear
          communication with healthcare providers, and practical preparation
          (care plans, logistics, rest) often matter more than a single calendar
          number.
        </p>
        <p className="mt-3 text-muted-foreground">
          Attitudes toward control and flexibility also influence the experience.
          Countdown tools can help with planning and anticipation, but they
          should not replace clinical advice or create pressure when dates shift.
          Emotional readiness, trusted support people, and open questions for
          your care team are part of balanced preparation.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the pregnancy countdown calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Select the From date—usually the first day of the last menstrual
            period (LMP).
          </li>
          <li>
            Leave To blank to estimate the due date as LMP + 280 days, or enter a
            known estimated due date in To for a direct countdown (no extra 280
            days).
          </li>
          <li>Review days remaining (or overdue status), gestational weeks, and progress.</li>
          <li>Change dates to explore a different countdown.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          LMP mode: EDD = From + 280. Direct due-date mode: To is the target; the
          tool does not add another 280 days. If only To is entered, an
          LMP-equivalent of To − 280 is used for gestational age display.
        </div>
      </section>

      <section id="similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Our similar countdown tools to due date calendar
        </h2>
        <p className="mt-3 text-muted-foreground">
          Omega also offers other countdown and date tools for milestones and
          planning:
        </p>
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
              href="/tools/day-countdown-calculator"
              className="text-primary hover:underline"
            >
              Day Countdown Calculator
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
              href="/tools/hour-countdown-calculator"
              className="text-primary hover:underline"
            >
              Hour Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/due-date-calculator"
              className="text-primary hover:underline"
            >
              Due Date Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/pregnancy-calculator"
              className="text-primary hover:underline"
            >
              Pregnancy Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="pc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
