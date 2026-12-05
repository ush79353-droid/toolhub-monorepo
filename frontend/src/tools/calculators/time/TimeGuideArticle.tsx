import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TC_FAQS } from './content';

export function TimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Time Calculator</h2>
        <p className="mt-3 text-muted-foreground">
          Add, subtract, multiply, and divide hours, minutes, and seconds—or
          measure elapsed time between dates/times and clock times. Duration
          arithmetic uses integer seconds; clock and date modes are clearly
          separated from duration math.
        </p>
      </section>

      <section id="add-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Add Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert each duration to seconds, add, then normalize with carry at 60
          seconds and 60 minutes. Engine example:{' '}
          <strong className="text-accent">2:30:45 + 1:15:30 = 3:46:15</strong>.
          Also see{' '}
          <Link
            href="/tools/add-time-calculator"
            className="text-primary hover:underline"
          >
            Add Time Calculator
          </Link>
          .
        </p>
      </section>

      <section id="subtract-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Subtract Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          D = T₁ − T₂ in seconds. Example:{' '}
          <strong className="text-accent">5:30:00 − 2:15:00 = 3:15:00</strong>.
          If Time 2 is longer, the result is negative (e.g. −1:30:00)—inputs are
          not reversed. Dedicated tool:{' '}
          <Link
            href="/tools/subtract-time-calculator"
            className="text-primary hover:underline"
          >
            Subtract Time Calculator
          </Link>
          .
        </p>
      </section>

      <section id="multiply-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Multiply Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          R = T × n. Example:{' '}
          <strong className="text-accent">1:30:00 × 3 = 4:30:00</strong>. Decimal
          multipliers round the absolute product to the nearest second before
          formatting.
        </p>
      </section>

      <section id="divide-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Divide Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          R = T / n (n ≠ 0). Example:{' '}
          <strong className="text-accent">3:00:00 ÷ 2 = 1:30:00</strong>. Zero
          divisors are rejected.
        </p>
      </section>

      <section id="date-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Date Time Calculator — Calculate the Time Between Dates
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter start and end date+time. The difference uses UTC timestamps built
          from those fields, so leap days and month lengths are real calendar
          math—not fixed 30-day months. End before start yields a negative span.
        </p>
      </section>

      <section id="time-to-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time and Date Calculator — Time to Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Clock elapsed time between two HH:MM values. Example: 22:30 → 02:15
          with next-day →{' '}
          <strong className="text-accent">3h 45m</strong>. Distinct from duration
          add/subtract.
        </p>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate time manually
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Convert to seconds: T = h×3600 + m×60 + s.</li>
          <li>Add, subtract, multiply, or divide.</li>
          <li>Convert |result| back with ÷3600 / ÷60 remainders; keep the sign.</li>
        </ol>
      </section>

      <section id="subtract-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to subtract time without a calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Borrowing example: 5:20:15 − 2:45:30. Seconds 15−30 needs a borrow →
          75−30 = 45s and minutes become 19; minutes 19−45 needs a borrow →
          79−45 = 34m and hours 4−2 = 2h → 2:34:45. Prefer total-seconds to avoid
          borrow mistakes.
        </p>
      </section>

      <section id="multiply-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate time — multiplication
        </h2>
        <p className="mt-3 text-muted-foreground">
          45 minutes × 4 = 180 minutes = 3 hours. Or seconds: 2700×4 = 10800 s =
          3:00:00.
        </p>
      </section>

      <section id="divide-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate time — division
        </h2>
        <p className="mt-3 text-muted-foreground">
          A 6-hour task split among 3 people → 6×3600/3 = 7200 s = 2:00:00 each.
        </p>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/hours-calculator"
            className="text-primary hover:underline"
          >
            Hours Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/minute-calculator"
            className="text-primary hover:underline"
          >
            Minute Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          .
        </p>
      </section>

      <section id="time-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
