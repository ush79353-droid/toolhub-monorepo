import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ET_FAQS } from './content';

export function ElapsedTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Elapsed Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how much time passes between two moments—working hours, travel
          durations, activity tracking, overnight shifts, and time word
          problems. This tool supports both a plain hours/minutes/seconds
          duration card and a clock card with 12-hour (AM/PM) or 24-hour formats.
        </p>
      </section>

      <section id="what-is-elapsed-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is elapsed time? Definition
        </h2>
        <p className="mt-3 text-muted-foreground">
          Elapsed time is the amount of time between two events. If you go to
          bed at 10 PM and wake up at 6 AM, the elapsed time is 8 hours. The same
          idea applies to work schedules, travel, meetings, sleep, and everyday
          activities.
        </p>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Elapsed time = End − Start. When end is earlier than start on the
          clock, treat end as the next day (+24 hours).
        </div>
      </section>

      <section id="solve-word-problems" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I solve elapsed time word problems with this calculator?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The method depends on what information you have.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Scenario A — Duration and initial time are known
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Note the initial clock time.</li>
          <li>Note the duration to add or compare.</li>
          <li>
            Use related time tools if you need the resulting final clock time;
            this calculator focuses on the span between two known times.
          </li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Scenario B — Initial and final times are known
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Convert both times to a common format (12-hour or 24-hour).</li>
          <li>Enter the starting time.</li>
          <li>Enter the ending time.</li>
          <li>Read the calculated duration in hours, minutes, and seconds.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Scenario C — Overnight time calculation
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Enter the evening start (for example 10:30 PM / 22:30).</li>
          <li>Enter the early-morning end (for example 2:15 AM / 02:15).</li>
          <li>
            Because end is earlier, the calculator adds one day and reports 3
            hours 45 minutes.
          </li>
        </ol>
        <div className="mt-4 space-y-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950">
          <p>
            <strong>Worked example:</strong> 08:15:20 → 13:45:50 = 5 hours, 30
            minutes, 30 seconds (19,830 seconds).
          </p>
          <p>
            <strong>Overnight:</strong> 22:30:00 → 02:15:00 = 3 hours, 45
            minutes (13,500 seconds).
          </p>
        </div>
      </section>

      <section id="similar-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other tools similar to this elapsed time calculator
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/clock-duration-calculator"
              className="text-primary hover:underline"
            >
              Clock Duration Calculator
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
              href="/tools/time-duration-calculator"
              className="text-primary hover:underline"
            >
              Time Duration Calculator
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
      </section>

      <section id="elapsed-time-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ET_FAQS]} />
        </div>
      </section>
    </article>
  );
}
