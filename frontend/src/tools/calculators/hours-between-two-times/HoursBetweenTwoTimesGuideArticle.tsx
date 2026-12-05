import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HBTT_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function HoursBetweenTwoTimesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hours Between Two Times Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Calculate the hours, minutes, and seconds between two clock times.
          Useful for work shifts, meetings, appointments, travel, event
          planning, and personal time tracking—enter a start time and an end
          time to get the duration instantly, including overnight spans.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate hours between two times?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Convert both times to a 24-hour format.</li>
          <li>Subtract the starting time from the ending time.</li>
          <li>
            With minutes or seconds, work in total seconds, then convert back.
          </li>
          <li>Express the result as hours, minutes, and seconds.</li>
          <li>
            If end is earlier than start, add 24 hours (midnight rollover).
          </li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>Duration</strong> = End Time − Start Time
          </p>
          <p>
            Overnight:{' '}
            <strong>Duration</strong> = End Time + 24 hours − Start Time
          </p>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does Hours Between Two Times Calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Accepts a starting time (hrs / min / sec).</li>
          <li>Accepts an ending time (hrs / min / sec).</li>
          <li>Converts both times into seconds from midnight.</li>
          <li>Calculates their difference in integer seconds.</li>
          <li>Handles midnight rollover when end &lt; start.</li>
          <li>Converts the difference into hours, minutes, and seconds.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Example: 9:00:00 AM → 5:00:00 PM ={' '}
            <strong>8 hrs 0 min 0 sec</strong>
          </p>
          <p>
            Overnight: 10:00:00 PM → 6:00:00 AM ={' '}
            <strong>8 hrs 0 min 0 sec</strong>
          </p>
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related tools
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
              href="/tools/elapsed-time-calculator"
              className="text-primary hover:underline"
            >
              Elapsed Time Calculator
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
              href="/tools/hour-countdown-calculator"
              className="text-primary hover:underline"
            >
              Hour Countdown Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="hours-between-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HBTT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
