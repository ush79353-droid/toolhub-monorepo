import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SUB_FAQS } from './content';

export function SubtractTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Subtract Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Subtract one duration from another to get an exact difference in
          hours, minutes, and seconds. Values are durations—not clock times—so
          totals may exceed 24 hours, and a negative result simply means Time 2
          is longer than Time 1.
        </p>
      </section>

      <section id="how-to-subtract" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to subtract time with this time math calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter Time 1 hours, minutes, and seconds.</li>
          <li>Enter Time 2 hours, minutes, and seconds.</li>
          <li>Read the automatic difference (including a minus when needed).</li>
          <li>Use Share, Reload (sample), or Clear as needed.</li>
        </ol>
      </section>

      <section id="manual-math" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to add and subtract time by yourself
        </h2>
        <p className="mt-3 text-muted-foreground">
          Convert to seconds with{' '}
          <span className="font-mono text-sm text-accent">
            T = h×3600 + m×60 + s
          </span>
          , then subtract{' '}
          <span className="font-mono text-sm text-accent">D = T₁ − T₂</span>.
          Convert |D| back with division and remainders.
        </p>
        <p className="mt-3 text-muted-foreground">
          Worked example (matches the calculator engine): Time 1 = 1h 20m 30s →
          4830 s. Time 2 = 0h 35m 45s → 2145 s. Difference = 2685 s →{' '}
          <strong className="text-accent">0h 44m 45s</strong>.
        </p>
      </section>

      <section id="how-to-add" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to add time</h2>
        <p className="mt-3 text-muted-foreground">
          Add hours, minutes, and seconds, then carry: every 60 seconds become
          one minute; every 60 minutes become one hour. Example: 1h 50m 40s +
          0h 20m 30s → 2h 11m 10s. Prefer{' '}
          <Link
            href="/tools/add-time-calculator"
            className="text-primary hover:underline"
          >
            Add Time Calculator
          </Link>{' '}
          for multi-row sums.
        </p>
      </section>

      <section id="negative" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding negative time differences
        </h2>
        <p className="mt-3 text-muted-foreground">
          <span className="font-mono text-sm text-accent">
            01:00:00 − 02:30:00 = −01:30:00
          </span>
          . The minus sign means the second duration is longer; the calculator
          never silently swaps your inputs.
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
            href="/tools/hours-and-minutes-calculator"
            className="text-primary hover:underline"
          >
            Hours and Minutes Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/minute-calculator"
            className="text-primary hover:underline"
          >
            Minute Calculator
          </Link>
          .
        </p>
      </section>

      <section id="subtract-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SUB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
