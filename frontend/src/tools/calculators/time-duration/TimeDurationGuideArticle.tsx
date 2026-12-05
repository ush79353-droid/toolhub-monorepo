import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TDUR_FAQS } from './content';

export function TimeDurationGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Time Duration Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Measure how long something takes with two independent tools: an
          elapsed HMS duration calculator and a clock-time interval calculator.
          Duration math uses integer seconds so results stay exact.
        </p>
      </section>

      <section id="what-is-time" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is time?</h2>
        <p className="mt-3 text-muted-foreground">
          Time is commonly measured in hours, minutes, and seconds (60 seconds
          = 1 minute; 60 minutes = 1 hour). A 12-hour clock uses AM/PM with hours
          1–12; a 24-hour clock uses hours 0–23. Clock time marks a point on the
          day; elapsed duration is the length between two points or counters.
          Practical uses include shifts, study sessions, travel legs, and
          event planning. Related tools:{' '}
          <Link
            href="/tools/time-calculator"
            className="text-primary hover:underline"
          >
            Time Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/time-difference-calculator"
            className="text-primary hover:underline"
          >
            Time Difference Calculator
          </Link>
          .
        </p>
      </section>

      <section id="elapsed-howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the elapsed time calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the start time in hours, minutes, and seconds.</li>
          <li>Enter the end time the same way (hours may exceed 23).</li>
          <li>Optionally enable next-day or signed (allow negative) mode.</li>
          <li>Read the automatic duration in hours, minutes, and seconds.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example:{' '}
          <strong className="text-accent">
            09:15:20 → 17:45:50 = 08:30:30
          </strong>
          .
        </p>
      </section>

      <section id="clock-howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the clock time calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Choose 12-hour (default) or 24-hour format. Enter start and end hours,
          minutes, and seconds; pick AM/PM in 12-hour mode. Enable overnight when
          the end is on the next calendar day. Examples:{' '}
          <strong className="text-accent">
            08:30 AM → 05:45 PM = 9 hours 15 minutes
          </strong>
          ;{' '}
          <strong className="text-accent">
            10:30 PM → 02:15 AM = 3 hours 45 minutes
          </strong>
          ;{' '}
          <strong className="text-accent">
            09:15 AM → 11:45 AM = 2 hours 30 minutes
          </strong>
          .
        </p>
      </section>

      <section id="manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate time duration manually
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Convert each time to seconds: T = h×3600 + m×60 + s.</li>
          <li>Subtract: D = Te − Ts (add 86,400 for overnight when needed).</li>
          <li>
            Convert back: hours = ⌊D/3600⌋, minutes = ⌊(D mod 3600)/60⌋, seconds
            = D mod 60.
          </li>
        </ol>
        <div className="mt-4 space-y-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p>
            <strong>Example 1:</strong> 16:45:30 − 09:15:20 →{' '}
            <strong>07:30:10</strong>.
          </p>
          <p>
            <strong>Example 2 (borrowing):</strong> 15:10:05 − 08:25:40 → borrow
            seconds then minutes → <strong>06:44:25</strong>.
          </p>
          <p>
            <strong>Example 3 (overnight):</strong> 22:00 → 02:00 next day →{' '}
            <strong>04:00:00</strong>.
          </p>
        </div>
      </section>

      <section id="time-duration-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...TDUR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
