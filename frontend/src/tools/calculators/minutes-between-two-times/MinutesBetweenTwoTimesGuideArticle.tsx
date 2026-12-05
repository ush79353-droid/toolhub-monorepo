import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MBTT_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function MinutesBetweenTwoTimesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Welcome to Omega&apos;s minutes between two times calculator—a simple
          tool that finds how many minutes separate two clock times. Time is
          valuable, so skip hand arithmetic: enter a start time and an end time
          (hours, minutes, and seconds) and read the duration in minutes,
          including overnight intervals.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I calculate total minutes between two times?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Convert both times to 24-hour format.</li>
          <li>Subtract the starting time from the ending time.</li>
          <li>
            Multiply hours by 60 and add remaining minutes.
          </li>
          <li>
            Divide leftover seconds by 60 and add them as decimal minutes.
          </li>
          <li>
            If the interval crosses midnight, add 24 hours before converting.
          </li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>D</strong>
            <sub>seconds</sub> = T<sub>end</sub> − T<sub>start</sub>
          </p>
          <p>
            <strong>D</strong>
            <sub>minutes</sub> = D<sub>seconds</sub> ÷ 60
          </p>
          <p>
            Overnight: T<sub>end</sub> + 86,400 − T<sub>start</sub>
          </p>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does minutes between two times calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter a start time (hrs / min / sec).</li>
          <li>Enter an end time (hrs / min / sec).</li>
          <li>Both times convert to seconds from midnight.</li>
          <li>Elapsed seconds are calculated (with overnight wrap).</li>
          <li>Seconds ÷ 60 yields total minutes.</li>
          <li>Optionally switch the duration unit to hours or seconds.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            3:00 PM → 9:00 PM = <strong>360 minutes</strong>
          </p>
          <p>
            9:00 AM → 12:00 PM = <strong>180 minutes</strong>
          </p>
          <p>
            10:00 PM → 2:00 AM (overnight) = <strong>240 minutes</strong>
          </p>
          <p>
            1:30 PM → 3:45 PM = <strong>135 minutes</strong>
          </p>
          <p>
            10:00:00 → 10:01:30 = <strong>1.5 minutes</strong>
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
              href="/tools/hours-between-two-times-calculator"
              className="text-primary hover:underline"
            >
              Hours Between Two Times Calculator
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
        </ul>
      </section>

      <section id="minutes-between-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...MBTT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
