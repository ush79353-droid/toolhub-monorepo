import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ADDING_HOURS_MINUTES_FAQS } from './content';

export function AddingHoursAndMinutesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Adding Hours and Minutes Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Combine multiple hour-and-minute durations quickly—ideal for working
          hours, project planning, task tracking, study sessions, business
          operations, travel durations, personal scheduling, and activity
          logs. Enter up to 20 time values; the calculator sums them in
          integer minutes and shows a normalized hours-and-minutes total that
          does not reset at 24 hours.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this adding hours and minutes calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Select how many time values you want to add (up to 20).
          </li>
          <li>Enter each value in hours and minutes.</li>
          <li>
            Leave hours or minutes blank to treat that part as zero.
          </li>
          <li>Repeat for every entry you need.</li>
          <li>Review the automatically calculated total.</li>
        </ol>
        <p className="mt-3 rounded-lg border border-border bg-muted/20 px-3 py-2 text-sm text-muted-foreground">
          <strong className="text-accent">Note:</strong> This tool is built for
          hours and minutes durations. If you need seconds or mixed unit rows,
          use the{' '}
          <Link
            href="/tools/add-time-calculator"
            className="text-primary hover:underline"
          >
            Add Time Calculator
          </Link>{' '}
          or{' '}
          <Link
            href="/tools/30-min-calculator"
            className="text-primary hover:underline"
          >
            30 Min Calculator
          </Link>{' '}
          instead.
        </p>
      </section>

      <section id="how-to-add" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to add hours and minutes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add <strong className="text-accent">1 hour 45 minutes</strong> and{' '}
          <strong className="text-accent">2 hours 33 minutes</strong>:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Add the minute values: 45 + 33 = 78 minutes.</li>
          <li>
            Since 78 exceeds 60, convert 60 minutes into 1 hour (78 − 60 = 18
            minutes left).
          </li>
          <li>Add the hour portions: 1 + 2 = 3 hours.</li>
          <li>Add the carried hour: 3 + 1 = 4 hours.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Final result:{' '}
          <strong className="text-accent">4 hours and 18 minutes</strong>.
        </p>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other exciting time adding tools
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
              href="/tools/30-min-calculator"
              className="text-primary hover:underline"
            >
              30 Min Calculator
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
          <li>
            <Link
              href="/tools/subtract-time-calculator"
              className="text-primary hover:underline"
            >
              Subtract Time Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ADDING_HOURS_MINUTES_FAQS]} />
        </div>
      </section>
    </article>
  );
}
