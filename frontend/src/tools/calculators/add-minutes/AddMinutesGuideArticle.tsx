import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ADD_MINUTES_FAQS } from './content';

export function AddMinutesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Add Minutes Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add or subtract minutes (and other duration units) to find a total
          quickly—useful for meetings, movie runtimes, study sessions, work
          schedules, task planning, travel, and everyday time management. Enter
          up to 20 values; new rows appear as you fill the last one.
        </p>
      </section>

      <section id="adding-minutes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Adding minutes with our add minutes calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Enter the time values you wish to add. You can enter up to 20
            values—more rows appear as you fill existing fields.
          </li>
          <li>
            The default unit is minutes. Change the unit next to each input if
            needed.
          </li>
          <li>
            Select Result&apos;s units (default minutes) for how the total is
            displayed.
          </li>
          <li>The calculator updates the result automatically.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Cinema example:</strong> 12 minutes +
          15 minutes + 20 minutes ={' '}
          <strong className="text-accent">47 minutes</strong>.
        </p>
      </section>

      <section id="subtracting-minutes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Subtracting minutes and negative time
        </h2>
        <p className="mt-3 text-muted-foreground">
          Set a row&apos;s Sign to − to subtract. Example: 50 minutes − 15
          minutes = <strong className="text-accent">35 minutes</strong>.
          Negative values can represent time deducted from a budget. If the
          subtracted amount is larger—30 minutes − 45 minutes—the result is{' '}
          <strong className="text-accent">−15 minutes</strong>. Double-check
          signs when a negative total is unexpected.
        </p>
      </section>

      <section id="related-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other relevant calculators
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
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ADD_MINUTES_FAQS]} />
        </div>
      </section>
    </article>
  );
}
