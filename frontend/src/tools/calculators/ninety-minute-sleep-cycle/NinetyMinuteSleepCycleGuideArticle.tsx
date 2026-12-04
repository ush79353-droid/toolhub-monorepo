import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { NINETY_MINUTE_SLEEP_CYCLE_FAQS } from './content';

export function NinetyMinuteSleepCycleGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What This Calculator Does
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Enter how long you usually take to fall asleep, then choose a bedtime
          or a wake-up time. The tool lists suggested wake times or bedtimes that
          land after a whole number of sleep cycles (3–6), using a default
          90-minute cycle length unless you enter custom lengths.
        </p>
      </section>

      <section id="cycles" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Are 90-Minute Sleep Blocks?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          During sleep, the brain moves through light sleep (N1/N2), deep sleep
          (N3), and REM. One full cycle averages about 90 minutes. Waking near
          the end of a cycle may feel easier than waking mid-cycle, but timing
          varies by person and night.
        </p>
      </section>

      <section id="how-much" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          How Many Hours of Sleep Do I Need?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          National Sleep Foundation guidance (Hirshkowitz et al., Sleep Health
          2015) summarizes age-band ranges such as 7–9 hours for most adults
          18–64 and 7–8 hours for adults 65+. CDC notes that fewer than seven
          hours is often insufficient for adults. Individual needs differ.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Confirm time to fall asleep (default 15 minutes).</li>
          <li>
            Optionally enable custom cycle lengths; otherwise each cycle is 90
            minutes.
          </li>
          <li>Pick a sleeping time to see wake-up suggestions, and/or a waking time for bedtime suggestions.</li>
          <li>
            Optionally open “How dangerous is my sleep routine?” and select
            average nightly hours to view the Shen 2016 association table.
          </li>
          <li>Use Reload calculator to restore defaults.</li>
        </ol>
      </section>

      <section id="risks" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          Risks of Sleep Deprivation
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Short sleep is linked with drowsiness, fatigue, irritability, and
          higher long-term cardiometabolic risk in observational research. The
          optional mortality panel cites Shen et al. 2016 relative risks versus
          7 hours/night for adults and is not a clinical diagnosis tool.
        </p>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...NINETY_MINUTE_SLEEP_CYCLE_FAQS]} />
      </section>
    </article>
  );
}
