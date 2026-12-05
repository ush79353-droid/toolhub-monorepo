import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COUNT_HOURS_FAQS } from './content';

export function CountHoursGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Count Hours Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add multiple time values to calculate total hours and duration. Use it
          for working hours, daily or weekly schedules, exercise and study
          sessions, project tracking, and payroll-style totals. Hours, minutes,
          and seconds are all supported—and you can mix units in one sum.
        </p>
      </section>

      <section id="work-hours" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to count your work hours in a given day
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify the time worked in each work period.</li>
          <li>Convert minutes into hours where necessary.</li>
          <li>Add all working periods.</li>
          <li>Include additional work durations if needed.</li>
          <li>Review the final total.</li>
        </ol>
        <h3 className="mt-6 text-lg font-semibold text-accent">
          Worked example
        </h3>
        <p className="mt-2 text-muted-foreground">
          Suppose someone works from 8:30 AM to 4:00 PM. That span is 7 hours 30
          minutes. Enter each period separately in this calculator to build a
          daily total when you have multiple shifts.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our count hours calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the number of time values you want to add together.</li>
          <li>Enter the first time value.</li>
          <li>Choose the appropriate time unit (hrs, min, or sec).</li>
          <li>Enter the remaining time values.</li>
          <li>Add an optional extra duration using Total Time.</li>
          <li>Review the automatically calculated result.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          You can add up to 20 time values in one calculation.
        </p>
      </section>

      <section id="exercise-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to count the hours I spent exercising using minutes and seconds?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Combine multiple exercise sessions by converting each to seconds, then
          summing:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Day 1: 40 minutes 20 seconds</li>
          <li>Day 2: 30 minutes 52 seconds</li>
          <li>Day 3: 55 minutes 40 seconds</li>
        </ul>
        <div className="mt-4 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm">
          Seconds: 20 + 52 + 40 = 112 → 1 min 52 sec
          <br />
          Minutes: 40 + 30 + 55 = 125 → +1 = 126 min → 2 h 6 min
          <br />
          Total: 2 hours, 6 minutes, 52 seconds
        </div>
        <p className="mt-3 text-muted-foreground">
          In the calculator, enter each minutes block and each seconds block as
          separate rows (or convert each day to one unit first). The sum is
          7,612 seconds = 2 hrs : 6 min : 52 sec.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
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
              href="/tools/time-duration-calculator"
              className="text-primary hover:underline"
            >
              Time Duration Calculator
            </Link>
          </li>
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
              href="/tools/hours-and-minutes-calculator"
              className="text-primary hover:underline"
            >
              Hours and Minutes Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...COUNT_HOURS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
