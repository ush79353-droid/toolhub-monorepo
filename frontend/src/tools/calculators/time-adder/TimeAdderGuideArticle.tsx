import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIME_ADDER_FAQS } from './content';

export function TimeAdderGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Adder Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Time Adder Calculator helps you quickly add multiple time values
          in hours, minutes, and seconds. Use it for time tracking, work
          schedules, project durations, and everyday calculations when you need
          a total accumulated duration—not a clock that wraps at midnight.
          Choose up to twenty time entries; the calculator converts each row to
          seconds, sums them, and shows the normalized total.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this time adder calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            First, select how many time values you want to add. You can enter up
            to 20 time values.
          </li>
          <li>Enter hours, minutes, and seconds for each Time row.</li>
          <li>
            Leave unused fields empty—they count as zero during the sum.
          </li>
          <li>Review the Total time result as it updates automatically.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: Time 1 = 1 hour, 30 minutes, 20 seconds and Time 2 = 2 hours,
          15 minutes, 40 seconds. Combined: 3 hours, 46 minutes (exactly 3 hrs |
          46 min | 0 sec).
        </p>
      </section>

      <section id="how-to-add" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to add times together
        </h2>
        <p className="mt-3 text-muted-foreground">
          Adding times is like adding ordinary numbers, except seconds and
          minutes carry when their totals exceed 59. Example: 48 seconds + 37
          seconds = 85 seconds. Since 60 seconds equal one minute, 85 seconds =
          1 minute and 25 seconds. The same carry principle applies to minutes
          overflowing into hours.
        </p>
        <p className="mt-3 text-muted-foreground">
          Mathematically, total seconds =
          Σ(Hours×3600 + Minutes×60 + Seconds). Then normalize:{' '}
          <span className="tabular-nums">
            H = ⌊T/3600⌋, M = ⌊(T mod 3600)/60⌋, S = T mod 60
          </span>
          . Hours are never reduced modulo 24—so long projects can show totals
          like 28 hours or 100+ hours.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related time tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/add-time-calculator"
              className="text-primary hover:underline"
            >
              Add Time Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/add-minutes-calculator"
              className="text-primary hover:underline"
            >
              Add Minutes Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/adding-hours-and-minutes-calculator"
              className="text-primary hover:underline"
            >
              Adding Hours and Minutes Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/30-min-calculator"
              className="text-primary hover:underline"
            >
              30 Min Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/count-hours-calculator"
              className="text-primary hover:underline"
            >
              Count Hours Calculator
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
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TIME_ADDER_FAQS]} />
        </div>
      </section>
    </article>
  );
}
