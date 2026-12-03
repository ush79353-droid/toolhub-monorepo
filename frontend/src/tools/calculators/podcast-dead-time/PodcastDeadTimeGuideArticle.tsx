import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PODCAST_DEAD_TIME_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function PodcastDeadTimeGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Podcast Calculator?
      </h2>
      <p className={p}>
        This Omega Calculators tool estimates how much of your routine might
        support podcast listening and how many episode-equivalents that could
        cover under your efficiency and playback assumptions.
      </p>

      <h2 id="routine" className={h2}>
        How to Fit Podcasts Into Your Daily Routine
      </h2>
      <p className={p}>
        Suitable moments are often repetitive tasks that do not demand full
        verbal focus—steady walks, chores, or some exercise. Skip listening when
        awareness of people, traffic, or equipment matters more.
      </p>

      <h2 id="how-much" className={h2}>
        How Much Time Can You Spend Listening?
      </h2>
      <p className={p}>
        Available time is the sum of the activities you enter. Listening
        efficiency scales that down to effective listening minutes. Avoid counting
        the same minutes in two overlapping categories.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Podcast Calculator Work?
      </h2>
      <pre className={pre}>{`Available (min/day) = travel + chores + exercise + other + custom
Effective (min/day) = Available × efficiency
Weekly listening = Effective × listening days/week
Weekly content = Weekly listening × playback speed
Episode equivalents = Content ÷ episode length
Complete episodes = floor(equivalents)
Yearly listening = Weekly × 365.2425 / 7
Monthly listening = Yearly / 12`}</pre>

      <h2 id="playback" className={h2}>
        How Does Playback Speed Affect Listening Time?
      </h2>
      <p className={p}>
        Faster speeds increase content heard per clock minute. At 1.5×, 90
        listening minutes consume 135 minutes of normal-speed content. Speeds
        under 1× stretch the clock.
      </p>

      <h2 id="episodes" className={h2}>
        How Many Podcast Episodes Can You Finish?
      </h2>
      <p className={p}>
        Divide content minutes by average episode length. Equivalents can be
        fractional; complete counts use the floor so unfinished episodes are not
        overstated.
      </p>

      <h2 id="horizons" className={h2}>
        Weekly, Monthly, and Yearly Podcast Listening
      </h2>
      <p className={p}>
        Weekly values come from your listening-day model. Yearly expands with a
        mean tropical year (365.2425 days); monthly is yearly ÷ 12—not a flat
        4-week month.
      </p>

      <h2 id="commute" className={h2}>
        Podcast Listening During Commuting
      </h2>
      <p className={p}>
        Commutes can look like “dead time,” but safety comes first. Do not use
        this calculator as permission to ignore road or transit rules.
      </p>

      <h2 id="chores" className={h2}>
        Podcast Listening During Household Activities
      </h2>
      <p className={p}>
        Routine cleaning or folding laundry often pairs well with audio. Pause
        for cooking with heat, sharp tools, or anything that needs full focus.
      </p>

      <h2 id="learn" className={h2}>
        Podcasts for Learning and Entertainment
      </h2>
      <p className={p}>
        Shows can entertain or introduce ideas. Learning outcomes depend on the
        material and your attention—this tool does not certify educational
        results.
      </p>

      <h2 id="habits" className={h2}>
        How to Improve Podcast Listening Habits
      </h2>
      <ul className={ul}>
        <li>Queue a short list instead of endless browsing.</li>
        <li>Match speed to comprehension, not ego.</li>
        <li>Protect sleep and deep-work blocks from autoplay.</li>
        <li>Use offline downloads for unreliable networks.</li>
      </ul>

      <h2 id="vs-audio" className={h2}>
        Podcasts vs. Audiobooks
      </h2>
      <p className={p}>
        Podcasts are usually episodic; audiobooks are typically long-form titles.
        Omega also offers an audiobooks dead-time planner for book-length math.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Podcast Time Estimates
      </h2>
      <p className={p}>
        Results assume stable routines, episode lengths, and attention. Real weeks
        vary. Overlapping activities inflate totals if you enter them twice.
      </p>

      <h2 id="safety" className={h2}>
        Listening Safety
      </h2>
      <p className={p}>
        Never prioritize podcasts when surroundings, equipment, or other people
        require undivided attention. Estimates are for planning only.
      </p>

      <h2 id="pod-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...PODCAST_DEAD_TIME_FAQS]} />
      </div>
    </article>
  );
}
