import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BIRTHDAY_COUNTDOWN_FAQS } from './content';

export function BirthdayCountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Birthday Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how much time remains until a birthday date and time. The
          countdown breaks the difference into days, hours, minutes, and
          seconds and can tick live when From follows the clock. Use it for
          your birthday or someone else&apos;s upcoming celebration.
        </p>
      </section>

      <section id="culture-of-birthday" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The culture of the birthday
        </h2>
        <p className="mt-3 text-muted-foreground">
          Birthdays mark another year of life and are celebrated in many ways:
          family gatherings, cakes and candles, gifts, and personal milestones.
          Customs vary by culture and faith—some emphasize community feasts,
          others quiet reflection—yet the shared idea is marking the anniversary
          of a birth date with care for the person being celebrated.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our birthday countdown calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the starting From date and time (or keep it live).</li>
          <li>Select the birthday To date and time.</li>
          <li>Read days, hours, minutes, and seconds remaining.</li>
          <li>Watch the live countdown update each second when synced.</li>
          <li>Share, reload, or clear as needed.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Custom countdown mode uses your exact To timestamp and never rewrites
          it. Recurring next-birthday helpers (Reload) snap To to the next
          anniversary of today&apos;s month and day using the Birthday
          Calculator Feb 29 → Feb 28 convention in non-leap years.
        </p>
      </section>

      <section id="other-countdowns" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other countdown calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/birthday-calculator"
              className="text-primary hover:underline"
            >
              Birthday Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/half-birthday-calculator"
              className="text-primary hover:underline"
            >
              Half Birthday Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/deadline-calculator"
              className="text-primary hover:underline"
            >
              Deadline Calculator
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
          <li>
            <Link
              href="/tools/date-to-date-calculator"
              className="text-primary hover:underline"
            >
              Date to Date Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-duration-calculator"
              className="text-primary hover:underline"
            >
              Time Duration Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-days-calculator"
              className="text-primary hover:underline"
            >
              Age in Days Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Specialized vacation/retirement/wedding/holiday countdown tools are
          linked only when those catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BIRTHDAY_COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
