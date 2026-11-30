import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AUDIOBOOKS_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent sm:text-2xl';
const p = 'mt-3 text-[15px] leading-7 text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1 pl-5 text-[15px] leading-7 text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 p-3 text-sm text-accent';

export function AudiobooksDeadTimeGuideArticle() {
  return (
    <article className="max-w-none">
      <h2 id="what-is" className={h2}>
        What Is an Audiobooks Calculator?
      </h2>
      <p className={p}>
        An audiobooks calculator estimates how much routine time could become
        listening time, then projects monthly and yearly audiobook capacity using
        listening efficiency and playback speed.
      </p>

      <h2 id="dead-time" className={h2}>
        What Is Dead Time?
      </h2>
      <p className={p}>
        “Dead time” here means potentially reclaimable minutes during traveling,
        chores, exercise, or similar activities—not a claim that the time is
        worthless or always safe for headphones.
      </p>

      <h2 id="reclaim" className={h2}>
        How Can Audiobooks Help Reclaim Unused Time?
      </h2>
      <p className={p}>
        When an activity allows partial attention safely, audio can turn transit
        or chores into learning or story time. Always prioritize safety and
        awareness over finishing a chapter.
      </p>

      <h2 id="daily" className={h2}>
        How to Calculate Daily Dead Time
      </h2>
      <pre className={pre}>{`Daily minutes =
  traveling + chores + exercise + other`}</pre>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly Dead Time
      </h2>
      <pre className={pre}>{`Weekly hours = (daily minutes ÷ 60) × listening days (1–7)`}</pre>

      <h2 id="monthly" className={h2}>
        How to Calculate Monthly Dead Time
      </h2>
      <p className={p}>
        Average month hours = weekly hours × 52 ÷ 12 under a 52-week year. That
        is an average, not every calendar month’s exact length.
      </p>

      <h2 id="yearly" className={h2}>
        How to Calculate Yearly Dead Time
      </h2>
      <pre className={pre}>{`Yearly hours = weekly hours × 52`}</pre>

      <h2 id="efficiency" className={h2}>
        How Audiobook Listening Efficiency Works
      </h2>
      <p className={p}>
        Effective hours = available hours × efficiency%. Presets: Focused 100%,
        Well-concentrated 95%, Medium 75%, Distracted 50%. Efficiency is a usable-
        attention estimate—not literal comprehension.
      </p>

      <h2 id="playback" className={h2}>
        What Is Audiobook Playback Speed?
      </h2>
      <p className={p}>
        Playback speed changes how long the file takes to finish: duration =
        original length ÷ speed. It is separate from efficiency.
      </p>

      <h2 id="duration" className={h2}>
        How to Calculate Audiobook Listening Duration
      </h2>
      <pre className={pre}>{`Playback duration = audiobook hours ÷ playback speed
Equivalents = (effective hours × speed) ÷ book length`}</pre>

      <h2 id="month-books" className={h2}>
        How Many Audiobooks Can You Listen to in a Month?
      </h2>
      <p className={p}>
        Example: 14 weekly hours → ≈60.67 monthly hours × 95% ÷ 10-hour book @
        1.0× ≈ 5.76 equivalents (~5 full books + 76% of the next).
      </p>

      <h2 id="year-books" className={h2}>
        How Many Audiobooks Can You Listen to in a Year?
      </h2>
      <p className={p}>
        Same inputs: 728 × 0.95 ÷ 10 ≈ 69.16 yearly equivalents.
      </p>

      <h2 id="ten-hour" className={h2}>
        How Long Does It Take to Finish a 10-Hour Audiobook?
      </h2>
      <p className={p}>
        Listening days ≈ book hours ÷ (effective daily hours × speed). At 1.9
        effective hours/day and 1.0× ≈ 5.3 listening days.
      </p>

      <h2 id="commute" className={h2}>
        Audiobooks During Commuting
      </h2>
      <p className={p}>
        Commutes are common listening slots. Drivers must keep attention on the
        road and follow local rules; passengers have more flexibility.
      </p>

      <h2 id="chores" className={h2}>
        Audiobooks During Household Chores
      </h2>
      <p className={p}>
        Folding laundry or washing dishes often pairs well with audio. Pause for
        tasks that need careful hands or full focus.
      </p>

      <h2 id="exercise" className={h2}>
        Audiobooks During Exercise
      </h2>
      <p className={p}>
        Steady cardio can support listening. Outdoors, keep volume moderate and
        stay aware of traffic and people.
      </p>

      <h2 id="benefits" className={h2}>
        The Benefits of Listening to Audiobooks
      </h2>
      <ul className={ul}>
        <li>Use otherwise fragmented time</li>
        <li>Access books while hands or eyes are busy</li>
        <li>Build consistent learning or story habits</li>
      </ul>

      <h2 id="self-dev" className={h2}>
        Audiobooks for Personal Development
      </h2>
      <p className={p}>
        Pair listening with notes and one weekly action. Category selection in
        this calculator is descriptive only.
      </p>

      <h2 id="skills" className={h2}>
        Audiobooks for Learning New Skills
      </h2>
      <p className={p}>
        Audio can introduce ideas; deliberate practice still finishes the job.
      </p>

      <h2 id="vs-reading" className={h2}>
        Audiobooks vs. Traditional Reading
      </h2>
      <p className={p}>
        Print often wins for dense study and annotation; audio shines for
        narrative and multitasking-friendly slots.
      </p>

      <h2 id="habits" className={h2}>
        How to Improve Audiobook Listening Habits
      </h2>
      <p className={p}>
        Pick fixed slots, queue the next title in advance, and track weekly hours
        instead of only titles finished.
      </p>

      <h2 id="choose-speed" className={h2}>
        How to Choose an Appropriate Listening Speed
      </h2>
      <p className={p}>
        Start slower for unfamiliar narrators or technical books; raise speed
        only while comprehension stays comfortable.
      </p>

      <h2 id="comprehension" className={h2}>
        How to Improve Audiobook Comprehension
      </h2>
      <p className={p}>
        Rewind, take notes, reduce competing tasks, and drop speed when retention
        slips.
      </p>

      <h2 id="routine" className={h2}>
        How to Build an Audiobook Listening Routine
      </h2>
      <p className={p}>
        Choose days/week you can keep, protect a minimum daily minute target, and
        review the calculator’s monthly capacity before buying a long series.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Audiobook Listening Mistakes
      </h2>
      <ul className={ul}>
        <li>Assuming every “dead” minute is safe to reclaim</li>
        <li>Confusing efficiency % with comprehension %</li>
        <li>Double-counting speed and efficiency incorrectly</li>
        <li>Mixing 30-day months with 365-day years inconsistently</li>
      </ul>

      <h2 id="goals" className={h2}>
        Estimating Audiobook Completion Goals
      </h2>
      <p className={p}>
        Use yearly equivalents as an upper capacity, then set a lower personal
        goal to absorb vacations and busy weeks.
      </p>

      <h2 id="language" className={h2}>
        Using Audiobooks for Language Learning
      </h2>
      <p className={p}>
        Prefer slower speeds, graded titles, and transcripts when possible.
      </p>

      <h2 id="track" className={h2}>
        How to Track Audiobook Progress
      </h2>
      <p className={p}>
        Watch fractional equivalents and the progress bar toward the next book,
        or export listening hours from your app’s history.
      </p>

      <h2 id="consistency" className={h2}>
        Why Listening Consistency Matters
      </h2>
      <p className={p}>
        A modest daily habit compounds more reliably than occasional marathon
        weekends.
      </p>

      <h2 id="examples" className={h2}>
        Audiobook Time Management Examples
      </h2>
      <pre className={pre}>{`45+30+30+15 min/day × 7 days = 14 h/week
Monthly avg ≈ 60 h 40 min
@ 95% & 10 h book @ 1.0× → ≈ 5.76 / month, ≈ 69.16 / year`}</pre>

      <h2 id="ab-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...AUDIOBOOKS_FAQS]} />
      </div>
    </article>
  );
}
