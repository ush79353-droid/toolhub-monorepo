import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { STAR_WARS_MARATHON_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function StarWarsMarathonGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Star Wars Marathon?
      </h2>
      <p className={p}>
        A Star Wars marathon is a planned sequence of films and/or series
        watched back-to-back or across several days. This Omega Calculators
        tool estimates total watch time, optional breaks, daily pacing, and a
        finish date. It is an independent fan planner—not an official franchise
        product.
      </p>

      <h2 id="how-long" className={h2}>
        How Long Does It Take to Watch Star Wars?
      </h2>
      <p className={p}>
        Duration depends entirely on what you select. Nine theatrical Skywalker
        Saga episodes commonly total about 20.5 hours of runtime before breaks.
        Adding anthology films, the Clone Wars movie, or television seasons can
        multiply that many times over—especially long animated runs.
      </p>

      <h2 id="release-order" className={h2}>
        Star Wars Movies in Release Order
      </h2>
      <p className={p}>
        Release order follows real-world premiere chronology, beginning with A
        New Hope (1977), then Empire, Jedi, the prequels, sequels, and
        mid-timeline anthology films as they arrived in theaters. Series are
        sorted by their first release year when included.
      </p>

      <h2 id="chrono-order" className={h2}>
        Star Wars Movies in Chronological Order
      </h2>
      <p className={p}>
        Chronological (in-universe) lists usually start earlier in the timeline
        than 1977’s release. This calculator uses a simplified title-level
        ordering for planning. It is not a claim of a perfect scene-by-scene
        chronology where series and films overlap.
      </p>

      <h2 id="release-vs-chrono" className={h2}>
        Release Order vs. Chronological Order
      </h2>
      <p className={p}>
        Release order preserves mystery and twist structure for first-time
        viewers. Chronological order can clarify prequel politics and anthology
        placement but may change how reveals land. Neither is mandatory—pick the
        experience you want.
      </p>

      <h2 id="how-to-plan" className={h2}>
        How to Plan a Star Wars Marathon
      </h2>
      <ul className={ul}>
        <li>Choose a viewing order (or build a custom playlist).</li>
        <li>Select movies and optional series; edit runtimes if needed.</li>
        <li>Pick continuous or daily watching mode.</li>
        <li>Configure breaks, weekdays, and start date/time.</li>
        <li>Review totals, schedule, and estimated completion.</li>
        <li>Mark titles complete as you go to track remaining time.</li>
      </ul>

      <h2 id="calc-time" className={h2}>
        How to Calculate Marathon Watch Time
      </h2>
      <p className={p}>
        Total watch minutes = sum of selected runtimes. Break minutes depend on
        your policy (none, between titles, or timed intervals). Elapsed time in
        continuous mode may also add sleep nights between wake blocks. Required
        viewing days in daily mode ≈ ceil((watch + breaks) ÷ daily available
        minutes), counted only on enabled weekdays.
      </p>

      <h2 id="weekend" className={h2}>
        How to Plan a Weekend Marathon
      </h2>
      <p className={p}>
        Enable Saturday and Sunday only, raise daily availability, and keep
        breaks realistic for meals and stretch time. A full saga-plus-TV binge
        will not fit a single weekend—narrow the playlist to a trilogy or
        anthology double feature if the calendar is short.
      </p>

      <h2 id="tv-series" className={h2}>
        Star Wars TV Series and Marathon Duration
      </h2>
      <p className={p}>
        Series dominate total hours. Clone Wars, Rebels, and multi-season live
        action shows can add dozens of hours. This tool labels series aggregates
        as estimates because episode lengths and credit skips vary by platform.
      </p>

      <h2 id="tips" className={h2}>
        Tips for a Better Movie Marathon
      </h2>
      <ul className={ul}>
        <li>Schedule breaks before fatigue sets in.</li>
        <li>Protect sleep if the marathon spans multiple days.</li>
        <li>Do not force whole-day viewing—daily mode exists for a reason.</li>
        <li>Override runtimes for the exact cut you own or stream.</li>
        <li>Remember this is entertainment planning, not a contest.</li>
      </ul>

      <h2 id="viewing-orders" className={h2}>
        Popular Star Wars Viewing Orders
      </h2>
      <p className={p}>
        Common approaches include release order, episode number order (I–IX),
        simplified chronology, and fan sequences such as Machete (typically
        IV→V→II→III→VI, skipping Episode I). Fan orders are preferences, not
        official mandates.
      </p>

      <h2 id="results" className={h2}>
        Understanding the Marathon Results
      </h2>
      <p className={p}>
        Watch time is pure content. Elapsed time may include breaks and sleep.
        Viewing days are session counts; calendar finish dates skip disabled
        weekdays. Progress percentage uses completed titles versus the current
        selection. Estimates stay labeled when series data is approximate.
      </p>

      <h2 id="sw-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...STAR_WARS_MARATHON_FAQS]} />
      </div>
    </article>
  );
}
