import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { THIRTY_MIN_FAQS } from './content';

export function ThirtyMinGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          30 Min Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add and convert time durations—two or more entries with independent
          units. Useful for work scheduling, exercise and study blocks, meeting
          lengths, project tracking, and converting minutes into hours or
          seconds. The default setup is two minute fields; enter any valid
          durations to get an automatic total.
        </p>
      </section>

      <section id="how-much-is-30-min" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How much is 30 min?
        </h2>
        <p className="mt-3 text-muted-foreground">
          30 minutes is half an hour: 30 ÷ 60 = 0.5 hours. It also equals 1,800
          seconds. Common examples include a half-hour meeting, a 30-minute
          workout, a study sprint, or a short break.
        </p>
      </section>

      <section id="seconds-in-30-minutes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many seconds are in 30 minutes?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Start with 30 minutes.</li>
          <li>Multiply by 60 seconds per minute.</li>
          <li>30 × 60 = 1,800.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Result:</strong> 30 minutes = 1,800
          seconds.
        </p>
      </section>

      <section id="30-minutes-from-now" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What time is 30 minutes from now?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add 30 minutes to the current clock time. If it is 10:20 AM, 30
          minutes later is 10:50 AM. Crossing an hour: 10:45 AM + 30 minutes =
          11:15 AM. Crossing midnight also advances the calendar date. This
          page does not display a live clock—check your device time and add 30
          minutes, or enter durations below to sum planning blocks.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our 30 min calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select how many time entries to add (default 2).</li>
          <li>Enter the first duration and choose its unit.</li>
          <li>Enter the second duration and unit.</li>
          <li>Add more entries if needed by raising the count.</li>
          <li>Read the automatically calculated Total time.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Mix hours, minutes, seconds, and days in any combination. Example: 30
          min + 30 min = 1 hour; 1 hour + 30 minutes = 1 hour 30 minutes.
        </p>
      </section>

      <section id="related-calculators" className="scroll-mt-28">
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
              href="/tools/hours-and-minutes-calculator"
              className="text-primary hover:underline"
            >
              Hours and Minutes Calculator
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
              href="/tools/minute-calculator"
              className="text-primary hover:underline"
            >
              Minute Calculator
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
          <FAQAccordion faqs={[...THIRTY_MIN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
