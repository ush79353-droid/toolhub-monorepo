import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SPEAKING_TIME_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SpeakingTimeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Speaking Time Calculator?
      </h2>
      <p className={p}>
        It estimates how long a speech takes at a chosen words-per-minute (WPM)
        rate, or how many words fit an available slot. Paste a script to count
        words automatically.
      </p>

      <h2 id="how-works" className={h2}>
        How Does a Speaking Time Calculator Work?
      </h2>
      <p className={p}>
        Core relation: time (minutes) = words ÷ WPM. Reverse: words = minutes ×
        WPM. Optional pauses add overhead on top of the base duration.
      </p>

      <h2 id="words-to-time" className={h2}>
        How to Convert Words to Speaking Time
      </h2>
      <p className={p}>
        Example: 1,400 words at 140 WPM → 10 minutes. 350 words at 140 WPM → 150
        seconds (2 min 30 sec).
      </p>

      <h2 id="minutes-to-words" className={h2}>
        How to Convert Minutes to Words
      </h2>
      <p className={p}>
        Example: 15 minutes × 140 WPM = 2,100 words. Whole-word limits use floor
        rounding when planning scripts.
      </p>

      <h2 id="formula" className={h2}>
        Speaking Time Formula
      </h2>
      <p className={p}>
        Seconds = (words / WPM) × 60. Adjusted total can add pause-per-minute ×
        base minutes, fixed pauses, and intro/closing seconds.
      </p>

      <h2 id="wpm" className={h2}>
        What Is Words Per Minute?
      </h2>
      <p className={p}>
        WPM is the average spoken word rate. Calculator presets are planning
        defaults, not lab standards.
      </p>

      <h2 id="good-speed" className={h2}>
        What Is a Good Speaking Speed?
      </h2>
      <p className={p}>
        Clear presentations often target the 120–150 WPM range. Match pace to
        content difficulty and audience.
      </p>

      <h2 id="presentation" className={h2}>
        Average Presentation Speaking Speed
      </h2>
      <p className={p}>
        This tool’s default “Standard Presentation” preset is 140 WPM—a common
        planning choice.
      </p>

      <h2 id="conversation" className={h2}>
        Average Conversational Speaking Speed
      </h2>
      <p className={p}>
        Conversation presets around 150–170 WPM illustrate faster everyday talk;
        presentations usually stay slower for clarity.
      </p>

      <h2 id="clarity" className={h2}>
        How Speech Pace Affects Clarity
      </h2>
      <p className={p}>
        Too fast can blur details; too slow can lose attention. Rehearse with a
        timer near your planned WPM.
      </p>

      <h2 id="vs-reading" className={h2}>
        Speech Duration vs. Reading Duration
      </h2>
      <p className={p}>
        Silent reading is typically faster than speaking. Do not plan speeches
        with reading-speed WPM.
      </p>

      <h2 id="estimate" className={h2}>
        How to Estimate Speech Length
      </h2>
      <p className={p}>
        Draft, count words, pick a WPM, then add pauses for slides or applause.
      </p>

      <h2 id="five" className={h2}>
        How to Prepare a Five-Minute Speech
      </h2>
      <p className={p}>
        At 140 WPM, aim near 700 words, then cut for pauses and breathing room.
      </p>

      <h2 id="ten" className={h2}>
        How Many Words Fit in a Ten-Minute Presentation?
      </h2>
      <p className={p}>About 1,400 words at 140 WPM before extra pauses.</p>

      <h2 id="fifteen" className={h2}>
        How Many Words Fit in a Fifteen-Minute Speech?
      </h2>
      <p className={p}>About 2,100 words at 140 WPM.</p>

      <h2 id="thirty" className={h2}>
        How Many Words Fit in a Thirty-Minute Presentation?
      </h2>
      <p className={p}>About 4,200 words at 140 WPM.</p>

      <h2 id="factors" className={h2}>
        Factors Affecting Speaking Time
      </h2>
      <p className={p}>
        Nerves, accents, dense vocabulary, Q&A, demos, and media all change live
        length.
      </p>

      <h2 id="pauses" className={h2}>
        How Pauses Affect Speech Duration
      </h2>
      <p className={p}>
        Example: 1,400 words at 140 WPM = 600 s base; 5 pause seconds per minute
        adds 50 s → 650 s total (10 min 50 sec).
      </p>

      <h2 id="public" className={h2}>
        How to Estimate Time for Public Speaking
      </h2>
      <p className={p}>
        Use words-to-time for drafts and the planner for target slots. Measure a
        rehearsal to calibrate your personal WPM.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Speaking Time Calculator
      </h2>
      <p className={p}>
        Choose a mode, set WPM, enter words/time or paste text, optionally add
        pauses and a target duration, then copy the summary.
      </p>

      <h2 id="words-table" className={h2}>
        Words-to-Time Conversion Table
      </h2>
      <p className={p}>
        The results panel builds a live table from your selected WPM (default
        examples often cite 140 WPM).
      </p>

      <h2 id="minutes-table" className={h2}>
        Minutes-to-Words Conversion Table
      </h2>
      <p className={p}>
        Likewise, minutes × WPM fills the reverse table when you change speed.
      </p>

      <h2 id="improve" className={h2}>
        How to Improve Speech Timing
      </h2>
      <p className={p}>
        Mark pauses, cut redundancy, and rehearse until your timer matches the
        estimate within a small margin.
      </p>

      <h2 id="examples" className={h2}>
        Practical Examples
      </h2>
      <p className={p}>
        1,400 / 140 = 10 minutes. 15 × 140 = 2,100 words. 90 seconds × 140 =
        210 words.
      </p>

      <h2 id="st-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SPEAKING_TIME_FAQS]} />
      </div>
    </article>
  );
}
