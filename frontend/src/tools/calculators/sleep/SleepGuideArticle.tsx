import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SLEEP_DURATION_ROWS, SLEEP_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const h3 = 'mt-5 text-base font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function SleepGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="sleep-intro" className={h2}>
        Sleep
      </h2>
      <p className={p}>
        Sleep describes a recurring state in which the body and mind are at
        rest, reducing muscle activity, interaction with surroundings, and the
        ability to react to stimuli.
      </p>
      <p className={p}>
        Adequate sleep supports physical recovery, memory and learning, mood,
        and hormonal regulation. Circadian rhythms help time sleepiness and
        alertness across the day; light, schedule, and habits all influence that
        clock.
      </p>

      <h2 id="sleep-cycles" className={h2}>
        Sleep cycles
      </h2>
      <p className={p}>
        Overnight sleep usually moves through repeating cycles of non-REM and
        REM stages. Brain activity, breathing, and heart rate change with each
        stage. Planners often use about 90 minutes per cycle as a rough average;
        real cycle length varies between people and across the night, so treat
        calculator defaults as estimates—not a medical guarantee.
      </p>

      <h2 id="sleep-rem" className={h2}>
        REM and non-REM sleep
      </h2>
      <h3 className={h3}>REM sleep</h3>
      <p className={p}>
        REM (rapid eye movement) sleep features higher brain activity, vivid
        dreaming for many people, and roles in memory and emotional processing.
        Most skeletal muscles are temporarily quiet during REM.
      </p>
      <h3 className={h3}>Non-REM sleep</h3>
      <p className={p}>
        Non-REM includes lighter stages (N1, N2) and deep sleep (N3). Deep
        non-REM is especially linked with physical recovery and lower brain
        activity, with slower breathing and heart rate. REM and non-REM
        alternate through the night; deep sleep often dominates earlier cycles,
        with more REM later.
      </p>

      <h2 id="sleep-quality" className={h2}>
        Sleep quality
      </h2>
      <p className={p}>
        Hours in bed are only one factor. Consistency, interruptions,
        environment, stress, activity, light exposure, caffeine, and schedule
        all affect how restorative sleep feels. Enough time asleep still may not
        feel restorative if sleep is fragmented.
      </p>
      <ul className={ul}>
        <li>Keep a steady sleep and wake schedule when you can.</li>
        <li>Limit late caffeine and bright screens near bedtime.</li>
        <li>Use a dark, quiet, comfortable sleep space.</li>
      </ul>

      <h2 id="sleep-need" className={h2}>
        How much sleep do I need?
      </h2>
      <p className={p}>
        Recommended sleep duration varies by age. The ranges below are general
        public-health style guidance for planning—not a personal diagnosis.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm">
          <caption className="mb-2 text-left text-sm font-semibold text-accent">
            Recommended hours of sleep per day
          </caption>
          <thead>
            <tr className="bg-sky-700 text-white">
              <th className="border border-sky-800 px-3 py-2 text-left font-medium">
                Age group
              </th>
              <th className="border border-sky-800 px-3 py-2 text-left font-medium">
                Recommended hours of sleep per day
              </th>
            </tr>
          </thead>
          <tbody>
            {SLEEP_DURATION_ROWS.map((row, i) => (
              <tr
                key={row.age}
                className={i % 2 === 0 ? 'bg-white' : 'bg-muted/40'}
              >
                <td className="border border-border px-3 py-2 text-accent">
                  {row.age}
                </td>
                <td className="border border-border px-3 py-2 text-muted-foreground">
                  {row.hours}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="sleep-related" className={h2}>
        Related calculators
      </h2>
      <div className="mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm">
        Related:{' '}
        <Link
          href="/tools/hours-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Hours Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/time-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Time Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/age-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Age Calculator
        </Link>
      </div>

      <h2 id="sleep-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SLEEP_FAQS]} />
      </div>
    </article>
  );
}
