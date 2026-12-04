import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CLOCK_DURATION_FAQS } from './content';

export function ClockDurationGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Clock Duration Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find the hours, minutes, and seconds between two clock times. Choose
          12-hour (AM/PM) or 24-hour format, enter start and end, and read the
          duration. Overnight intervals wrap to the next day when end is before
          start; identical times return zero.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate time between two different clock hours?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the starting clock time.</li>
          <li>Enter the ending clock time.</li>
          <li>Select 12-hour or 24-hour format.</li>
          <li>Convert both times to seconds from midnight.</li>
          <li>Subtract start from end.</li>
          <li>
            If end is earlier than start, add 24 hours (overnight convention).
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: 7:48 AM → 4:13 PM. Convert 4:13 PM to 16:13, then
          16:13 − 7:48 = 8 hours 25 minutes.
        </p>
        <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
          You do not need to convert AM/PM manually—the calculator handles
          12-hour conversion automatically.
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the clock duration calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose clock format (12-hour or 24-hour).</li>
          <li>Enter start time (hour, minute, second; AM/PM if needed).</li>
          <li>Enter end time the same way.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          The Result section updates automatically and includes seconds.
        </p>
      </section>

      <section id="other-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other time-related tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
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
              href="/tools/time-difference-calculator"
              className="text-primary hover:underline"
            >
              Time Difference Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hours-calculator"
              className="text-primary hover:underline"
            >
              Hours Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/hours-and-minutes-calculator"
              className="text-primary hover:underline"
            >
              Hours and Minutes Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/time-calculator"
              className="text-primary hover:underline"
            >
              Time Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Specialized “elapsed time” or “minutes between” tools are linked only
          when those catalog routes exist.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CLOCK_DURATION_FAQS]} />
        </div>
      </section>
    </article>
  );
}
