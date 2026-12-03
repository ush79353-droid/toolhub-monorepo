import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TVS_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function TVSeriesDurationGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a TV Series Duration Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planning tool that estimates how long a TV series
        runs in continuous time, how skips change that total, and how a personal
        watching schedule maps onto calendar finish dates.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate the Duration of a TV Series
      </h2>
      <pre className={pre}>{`1. Pick average or season-by-season mode
2. Enter episode length (normalize to minutes)
3. Multiply by episode counts
4. Optionally subtract skips
5. Plan calendar days separately from runtime`}</pre>

      <h2 id="episode-length" className={h2}>
        How Episode Duration Affects Total Runtime
      </h2>
      <p className={p}>
        Runtime scales linearly with average episode length. A 10-minute change
        across 80 episodes is 800 minutes—over 13 continuous hours.
      </p>

      <h2 id="eps-season" className={h2}>
        How Episodes Per Season Affect Watching Time
      </h2>
      <p className={p}>
        Holding seasons fixed, more episodes per season raise total count and
        minutes one-for-one with the average duration.
      </p>

      <h2 id="seasons" className={h2}>
        How the Number of Seasons Affects Duration
      </h2>
      <p className={p}>
        In average mode, seasons multiply the per-season episode block. Later
        seasons with different lengths belong in season-by-season mode.
      </p>

      <h2 id="total-eps" className={h2}>
        Total Episodes Formula
      </h2>
      <pre className={pre}>{`Total episodes = episodes per season × seasons
(or Σ episode counts across seasons)`}</pre>

      <h2 id="total-time" className={h2}>
        Total Watching Time Formula
      </h2>
      <pre className={pre}>{`Total minutes = episode minutes × total episodes
(or Σ season episodes × season average minutes)`}</pre>

      <h2 id="min-hours" className={h2}>
        Converting Minutes to Hours
      </h2>
      <pre className={pre}>{`Hours = total minutes ÷ 60
Example: 4,000 ÷ 60 ≈ 66.67 hours`}</pre>

      <h2 id="hours-days" className={h2}>
        Converting Hours to Days
      </h2>
      <pre className={pre}>{`Continuous days = hours ÷ 24
Example: 66.67 ÷ 24 ≈ 2.78 days`}</pre>

      <h2 id="continuous" className={h2}>
        Understanding Continuous Watching Time
      </h2>
      <p className={p}>
        Continuous time assumes nonstop play with no sleep, work, or life
        interrupts. It answers “how long is the show?” not “when will I finish?”
      </p>

      <h2 id="calendar" className={h2}>
        Understanding Calendar Completion Time
      </h2>
      <p className={p}>
        Calendar completion counts only days you actually watch. Weekday filters
        matter: weekends-only can stretch a short runtime across many weeks.
      </p>

      <h2 id="binge" className={h2}>
        How to Calculate TV Series Binge-Watching Time
      </h2>
      <pre className={pre}>{`Sessions = ceil(remaining episodes ÷ episodes per session)
Weeks ≈ sessions ÷ sessions per week`}</pre>

      <h2 id="finish-date" className={h2}>
        How to Estimate a Finish Date
      </h2>
      <p className={p}>
        From your start date, walk forward day by day, counting only selected
        weekdays until enough viewing sessions cover remaining episodes or hours.
      </p>

      <h2 id="weekly" className={h2}>
        How to Build a Weekly TV Watching Schedule
      </h2>
      <p className={p}>
        Choose episodes or hours per day/week, mark available weekdays, and
        compare finish dates. Keep sessions realistic so the plan sticks.
      </p>

      <h2 id="one-ep" className={h2}>
        Watching One Episode per Day
      </h2>
      <p className={p}>
        Calendar viewing days ≈ remaining episodes when you watch every selected
        day. Eighty episodes with every day selected needs about 80 viewing days.
      </p>

      <h2 id="two-ep" className={h2}>
        Watching Two Episodes per Day
      </h2>
      <pre className={pre}>{`Viewing days = ceil(80 ÷ 2) = 40
(with every weekday selected)`}</pre>

      <h2 id="weekends" className={h2}>
        Watching Only on Weekends
      </h2>
      <p className={p}>
        Select Saturday and Sunday. The finish date skips Monday–Friday even
        though continuous runtime is unchanged.
      </p>

      <h2 id="variable" className={h2}>
        Calculating Different Episode Lengths
      </h2>
      <p className={p}>
        Season-by-season mode sums each row’s episodes × average minutes so early
        short seasons and later long seasons stay accurate.
      </p>

      <h2 id="specials" className={h2}>
        Accounting for Special Episodes
      </h2>
      <p className={p}>
        Raise a season’s average slightly, or add a one-episode “season” row for a
        feature-length special.
      </p>

      <h2 id="skip-intro" className={h2}>
        How Much Time Can Skipping Intros Save?
      </h2>
      <pre className={pre}>{`Saved minutes = intro minutes × episodes
Example: 2 × 80 = 160 minutes (2 h 40 m)`}</pre>

      <h2 id="skip-credits" className={h2}>
        How Much Time Can Skipping Credits Save?
      </h2>
      <p className={p}>
        Same pattern as intros. Use full-runtime subtraction only when credits are
        already inside the listed episode length.
      </p>

      <h2 id="progress" className={h2}>
        Tracking Completed Episodes
      </h2>
      <p className={p}>
        Enter how many episodes you have finished. Progress % =
        completed ÷ total × 100.
      </p>

      <h2 id="remaining" className={h2}>
        Calculating Remaining Watching Time
      </h2>
      <pre className={pre}>{`Remaining episodes = total − completed
Remaining minutes ≈ remaining × effective episode minutes
  − minutes already watched in the current episode`}</pre>

      <h2 id="compare" className={h2}>
        Comparing Series of Different Lengths
      </h2>
      <p className={p}>
        Compare adjusted hours, 8-hour workday equivalents, and 2-hour movie
        equivalents—or run two series with the same schedule to compare finish
        dates.
      </p>

      <h2 id="limits" className={h2}>
        Understanding Calculator Assumptions and Limitations
      </h2>
      <p className={p}>
        Averages ignore mid-season length swings. Finish dates ignore which hour
        of the day you watch. Breaks are session planning aids, not exact
        calendar blockers. Always treat results as planning estimates.
      </p>

      <h2 id="tvs-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TVS_FAQS]} />
      </div>
    </article>
  );
}
