import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GWAM_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function GwamGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is the GWAM Calculator?
      </h2>
      <p className={p}>
        A tool that computes gross words per minute from the number of words
        (or standardized characters) you typed and how long the session lasted.
        Optional sections cover Net WPM, accuracy, targets, estimates, and
        comparisons.
      </p>

      <h2 id="meaning" className={h2}>
        What Does GWAM Mean?
      </h2>
      <p className={p}>
        GWAM means Gross Words Per Minute—the raw production rate before
        subtracting typing mistakes.
      </p>

      <h2 id="gross" className={h2}>
        What Is Gross Words Per Minute?
      </h2>
      <p className={p}>
        It answers: “How many words did I produce per minute of typing time?”
        without adjusting for errors.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate GWAM
      </h2>
      <p className={p}>
        Count words, measure time, convert time to minutes, then divide words by
        minutes.
      </p>

      <h2 id="formula" className={h2}>
        GWAM Formula Explained
      </h2>
      <p className={p}>
        <code>GWAM = W / T</code> where W is words and T is minutes. Words per
        second = W / seconds, or GWAM / 60.
      </p>

      <h2 id="example" className={h2}>
        Gross Words Per Minute Calculation Example
      </h2>
      <p className={p}>
        200 words in 90 seconds → 1.5 minutes → 200 ÷ 1.5 = 133.33 GWAM. Other
        fixtures: 40 words / 30 s = 80; 100 / 2 min = 50; 600 / 10 min = 60.
      </p>

      <h2 id="measure-time" className={h2}>
        How to Measure Typing Time
      </h2>
      <p className={p}>
        Start when typing begins and stop when you finish. Use a stopwatch or
        practice timer. Enter the measured duration here.
      </p>

      <h2 id="sec-to-min" className={h2}>
        Converting Seconds to Minutes
      </h2>
      <p className={p}>
        Minutes = seconds ÷ 60. Hours × 60 = minutes. Changing the unit selector
        preserves the underlying duration.
      </p>

      <h2 id="one-minute" className={h2}>
        How Many Words Can You Type in One Minute?
      </h2>
      <p className={p}>
        That number is your GWAM (or Net WPM if you adjust for errors). At a
        steady 60 GWAM you average about 60 words each minute.
      </p>

      <h2 id="gwam-vs-wpm" className={h2}>
        GWAM vs WPM
      </h2>
      <p className={p}>
        People often say “WPM” for any words-per-minute figure. GWAM highlights
        the gross rate. Always check whether a score is gross or net.
      </p>

      <h2 id="gross-vs-net" className={h2}>
        Gross WPM vs Net WPM
      </h2>
      <p className={p}>
        Net WPM in this calculator uses a word-error model: (W − E) ÷ T. It is
        not the same as every commercial character-penalty formula.
      </p>

      <h2 id="accuracy" className={h2}>
        How Typing Accuracy Is Calculated
      </h2>
      <p className={p}>
        Word-level accuracy = (W − E) / W × 100 when W &gt; 0. Otherwise N/A.
      </p>

      <h2 id="standard5" className={h2}>
        Actual Words vs Five-Character Standard Words
      </h2>
      <p className={p}>
        Actual mode uses real word counts. Standard mode uses characters ÷ 5.
        Label which method you used—do not mix them silently.
      </p>

      <h2 id="errors" className={h2}>
        How Typing Errors Affect Net WPM
      </h2>
      <p className={p}>
        Example: 100 words, 8 errors, 2 minutes → gross 50, net 46, accuracy
        92%. Errors never exceed words in this model.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the GWAM Calculator
      </h2>
      <p className={p}>
        Enter words (or characters), choose a time unit, and read GWAM and words
        per second. Optionally open accuracy, target planner, time estimator,
        session compare, progress chart, or practice typing.
      </p>

      <h2 id="why-speed" className={h2}>
        Why Typing Speed Matters
      </h2>
      <p className={p}>
        Faster accurate typing reduces time on essays, emails, and forms—but
        accuracy protects quality.
      </p>

      <h2 id="students" className={h2}>
        Typing Speed for Students
      </h2>
      <p className={p}>
        Useful for timed exams and note-taking. Practice short daily sessions
        rather than marathon cramming.
      </p>

      <h2 id="office" className={h2}>
        Typing Speed for Office Workers
      </h2>
      <p className={p}>
        Comfortable speed with low error rates usually beats raw pace that
        needs heavy editing.
      </p>

      <h2 id="data-entry" className={h2}>
        Typing Speed for Data Entry
      </h2>
      <p className={p}>
        Data roles often prioritize keystroke accuracy and verification over
        maximum GWAM alone.
      </p>

      <h2 id="transcription" className={h2}>
        Typing Speed for Transcription
      </h2>
      <p className={p}>
        Transcription blends listening and typing; measure usable finished
        words, not just raw keystrokes.
      </p>

      <h2 id="improve-speed" className={h2}>
        How to Improve Typing Speed
      </h2>
      <p className={p}>
        Learn home-row technique, use timed drills, and raise goals gradually
        with the target planner.
      </p>

      <h2 id="improve-acc" className={h2}>
        How to Improve Typing Accuracy
      </h2>
      <p className={p}>
        Slow enough to stay accurate, review error patterns, and avoid looking
        down at keys when possible.
      </p>

      <h2 id="technique" className={h2}>
        Importance of Proper Keyboard Technique
      </h2>
      <p className={p}>
        Neutral wrists, upright posture, and consistent finger mapping reduce
        fatigue and mistakes.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Typing Speed Calculation Mistakes
      </h2>
      <p className={p}>
        Forgetting to convert seconds, mixing actual and five-character words,
        or calling Net WPM “GWAM.”
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Manual Typing Speed Calculators
      </h2>
      <p className={p}>
        Results depend on your counts and timing. They are not certification
        exams and do not invent population percentiles.
      </p>

      <h2 id="gwam-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...GWAM_FAQS]} />
      </div>
    </article>
  );
}
