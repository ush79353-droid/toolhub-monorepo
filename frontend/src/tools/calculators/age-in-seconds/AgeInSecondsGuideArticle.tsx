import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AGE_IN_SECONDS_FAQS } from './content';

export function AgeInSecondsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age in Seconds Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how many seconds separate your date of birth from a reference
          date. Elapsed calendar days (including leap days) are multiplied by
          86,400. Seconds are the SI base unit of time, so this view is a
          precise day-based count without requiring birth clock time.
        </p>
      </section>

      <section id="what-is-a-second" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a second?</h2>
        <p className="mt-3 text-muted-foreground">
          The second is the SI base unit of time. In modern metrology it is
          defined by a fixed number of oscillations of the caesium-133 atom.
          Civil clocks group 60 seconds into a minute, 60 minutes into an hour,
          and 24 hours into a day—so one civil day is 86,400 seconds.
        </p>
      </section>

      <section id="how-long-is-a-second" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How long is a second?
        </h2>
        <p className="mt-3 text-muted-foreground">
          One second is a short everyday interval—about a heartbeat—yet atomic
          clocks measure it with extreme stability for navigation, science, and
          international timekeeping.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1 minute = 60 seconds</li>
          <li>1 hour = 3,600 seconds</li>
          <li>1 day = 86,400 seconds</li>
          <li>1 week = 604,800 seconds</li>
          <li>Mean Gregorian year ≈ 31,556,952 seconds</li>
        </ul>
        <div className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          This calculator uses date-only civil days × 86,400. It does not model
          leap seconds or DST wall-clock spans.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the age in seconds?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the date of birth.</li>
          <li>Select the reference date.</li>
          <li>Calculate exclusive elapsed calendar days.</li>
          <li>Multiply by 86,400.</li>
          <li>Read the total age in seconds.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Formula:{' '}
          <strong className="text-accent">
            Age in Seconds = Elapsed Days × 86,400
          </strong>
          . Example: January 15, 2000 → January 15, 2025 = 9,132 days →{' '}
          <strong className="text-accent">789,004,800 seconds</strong>.
        </p>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Examples of calculations of age in seconds
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>1 day → 86,400 seconds</li>
          <li>1 week → 604,800 seconds</li>
          <li>Common year (365 days) → 31,536,000 seconds</li>
          <li>Leap year (366 days) → 31,622,400 seconds</li>
          <li>
            10 common years with no leap days → 10 × 31,536,000 = 315,360,000
            seconds (real spans add leap days when present)
          </li>
          <li>
            January 15, 2000 → January 15, 2025 → 9,132 days → 789,004,800
            seconds
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Leap years add an extra 86,400 seconds whenever February 29 falls
          inside the exclusive elapsed-day span.
        </p>
      </section>

      <section id="more-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          More than the age in seconds calculator
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/age-in-minutes-calculator"
              className="text-primary hover:underline"
            >
              Age in Minutes Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-in-hours-calculator"
              className="text-primary hover:underline"
            >
              Age in Hours Calculator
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
          <li>
            <Link
              href="/tools/age-in-months-calculator"
              className="text-primary hover:underline"
            >
              Age in Months Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/age-calculator"
              className="text-primary hover:underline"
            >
              Age Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/chronological-age-calculator"
              className="text-primary hover:underline"
            >
              Chronological Age Calculator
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
          <FAQAccordion faqs={[...AGE_IN_SECONDS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
