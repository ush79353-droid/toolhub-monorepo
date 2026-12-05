import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COUNTDOWN_FAQS } from './content';

export function CountdownGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Countdown Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          A countdown measures the time remaining between a starting moment and
          a target. Use this calculator for birthdays, holidays, New Year&apos;s
          Eve, weddings, deadlines, appointments, and other milestones — then
          read days, hours, minutes, and seconds at a glance.
        </p>
      </section>

      <section id="what-is-countdown" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a countdown: calculating time backward
        </h2>
        <p className="mt-3 text-muted-foreground">
          A countdown looks forward from a start time toward an event and
          expresses the remaining span in days, hours, minutes, and seconds. The
          calculator subtracts the starting timestamp from the target timestamp
          and breaks that difference into familiar units.
        </p>
      </section>

      <section id="why-countdowns" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do we like countdowns?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Countdowns build anticipation and excitement, help with event
          preparation and deadlines, and make time feel concrete. They motivate
          planning for personal milestones and keep everyday schedules in view.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you calculate a countdown?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the starting date and time.</li>
          <li>Choose the target date and time.</li>
          <li>Calculate the difference between both timestamps.</li>
          <li>Convert the difference into days, hours, minutes, and seconds.</li>
          <li>Display the final countdown.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-accent">
          <p className="font-mono text-sm sm:text-base">
            Time Difference = Target DateTime − Starting DateTime
          </p>
        </div>
        <h3 className="mt-6 text-lg font-semibold text-accent">
          Worked example
        </h3>
        <p className="mt-2 text-muted-foreground">
          From September 1, 2026 — 10:00 AM to September 3, 2026 — 12:30 PM:
        </p>
        <div className="mt-3 rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm">
          2 days, 2 hours, 30 minutes
          <br />
          = 50.5 hours = 3,030 minutes = 181,800 seconds
        </div>
      </section>

      <section id="timer-countdowns" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Smaller-scale countdowns: timer countdown calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Long-term date countdowns span days or months. Short timers focus on
          hours, minutes, or seconds — useful for cooking, exercise, work
          sessions, meetings, breaks, and everyday reminders. This tool covers
          both: set From and To minutes apart or years apart.
        </p>
      </section>

      <section id="other-countdowns" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other countdown calculators
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/birthday-countdown-calculator"
              className="text-primary hover:underline"
            >
              Birthday Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/calendar-countdown-calculator"
              className="text-primary hover:underline"
            >
              Calendar Countdown Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/birthday-calculator"
              className="text-primary hover:underline"
            >
              Birthday Calculator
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
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...COUNTDOWN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
