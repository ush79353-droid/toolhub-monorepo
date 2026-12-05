import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { RPM_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function RoundsPerMinuteGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Rounds per Minute Calculator turns a counted quantity and an
          elapsed time into a standardized per-minute rate (RPM). Enter how many
          rounds were counted and how long the count took—in seconds, minutes, or
          hours—and the tool normalizes the result to rounds per minute. It is a
          general rate-measurement aid for education and reporting, not a weapon
          selector or firing guide.
        </p>
        <div className={calloutClass}>
          Converting every duration to a common time unit (seconds or minutes)
          before dividing avoids unit mistakes when comparing measurements taken
          over different intervals.
        </div>
      </section>

      <section id="rpm-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is rounds per minute?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Rounds per minute (RPM) is a rate: the number of counted rounds
          expressed as if that activity continued for exactly one minute. “Rounds”
          here simply means discrete counted events. The elapsed clock time is
          the denominator. Normalizing to one minute makes it easier to compare
          counts that happened over unequal durations.
        </p>
        <p className="mt-3 text-muted-foreground">
          An actual count (for example, 45 rounds in 30 seconds) is not the same
          as the normalized rate (90 RPM). The calculator reports the normalized
          rate from your inputs.
        </p>
      </section>

      <section id="rpm-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate rounds per minute — Rounds per minute calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          The calculator uses two inputs: number of rounds fired and time taken.
          Example: 90 rounds over 1 minute.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine the number of rounds counted.</li>
          <li>Determine the elapsed time.</li>
          <li>Convert the elapsed time into a consistent unit.</li>
          <li>Apply the RPM formula.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            <strong>RPM = Number of rounds ÷ Time in minutes</strong>
          </p>
          <p>Seconds: RPM = (Number of rounds × 60) ÷ Time in seconds</p>
          <p>Hours: RPM = Number of rounds ÷ (Time in hours × 60)</p>
          <p>
            Internally: convert time to seconds, then RPM = (N ÷ T_seconds) × 60
          </p>
        </div>
        <div className={calloutClass}>
          Worked example: 90 rounds in 1 minute → RPM = 90 ÷ 1 ={' '}
          <strong>90 rounds per minute</strong>.
        </div>
      </section>

      <section id="rpm-implications" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding the practical implications of rounds per minute
        </h2>
        <p className="mt-3 text-muted-foreground">
          RPM is useful whenever you need a standardized rate for reporting or
          comparison: two counts taken over different clock times become
          comparable once both are expressed per minute. Measurement quality
          still depends on accurate counting and timing. An average rate also
          does not reveal whether activity was steady, bursty, or paused inside
          the interval—so instantaneous peaks can differ from the period average.
        </p>
        <p className="mt-3 text-muted-foreground">
          Keep unit conversion explicit. Mixing seconds and minutes without
          converting is a common source of large errors. This calculator handles
          that conversion for you while leaving interpretation of the rate to
          your measurement context.
        </p>
      </section>

      <section id="rpm-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...RPM_FAQS]} />
        </div>
      </section>
    </article>
  );
}
