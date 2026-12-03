import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TD_FAQS } from './content';

export function TimeDifferenceGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Difference Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Find how far apart two durations, clock times, or date–times are.
          Duration comparison uses integer seconds. Clock elapsed time is not
          the same as duration arithmetic—use the matching mode so inputs are
          not misread.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the time difference calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose a mode: absolute duration, signed duration, clock, or date–time.</li>
          <li>Enter Time 1 (or start clock/date) with hours, minutes, and seconds as needed.</li>
          <li>Enter Time 2 (or end clock/date).</li>
          <li>Read the automatic Time Difference in hours, minutes, and seconds (plus days when useful).</li>
          <li>Use Share, Reload, or Clear on the action bar as needed.</li>
        </ol>
      </section>

      <section id="duration-diff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Calculate the difference between two times
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert each duration to seconds, then take the absolute difference
          (absolute mode) or keep the signed T₁−T₂ (signed mode). Example:{' '}
          <strong className="text-accent">
            4 hrs 25 min 30 sec − 1 hr 10 min 20 sec = 3 hrs 15 min 10 sec
          </strong>
          . Screenshot-style fixture:{' '}
          <strong className="text-accent">
            5:30:45 vs 2:15:20 → 3:15:25
          </strong>
          . Related:{' '}
          <Link
            href="/tools/subtract-time-calculator"
            className="text-primary hover:underline"
          >
            Subtract Time Calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/time-calculator"
            className="text-primary hover:underline"
          >
            Time Calculator
          </Link>
          .
        </p>
      </section>

      <section id="clock-diff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Clock time difference calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Clock times mark points on a day—not free-form durations. Use 24-hour
          HH:MM or 12-hour with AM/PM. Same-day example: 8:15 AM → 5:45 PM ={' '}
          <strong className="text-accent">9 hours 30 minutes</strong>. Overnight:
          10:30 PM → 2:15 AM (next day) ={' '}
          <strong className="text-accent">3 hours 45 minutes</strong>.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the time difference?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Convert both durations to seconds: T = h×3600 + m×60 + s.</li>
          <li>
            Absolute: D = |T₁ − T₂|. Signed: D = T₁ − T₂ (preserve the sign).
          </li>
          <li>
            Convert |D| back: hours = ⌊D/3600⌋, minutes = ⌊(D mod 3600)/60⌋,
            seconds = D mod 60 (split days when D ≥ 86400).
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Borrowing alternative: subtract column by column, borrowing 60 seconds
          or 60 minutes when needed. Total-seconds avoids most borrow mistakes.
        </p>
      </section>

      <section id="time-diff-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...TD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
