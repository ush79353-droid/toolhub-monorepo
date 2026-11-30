import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { KPH_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function KeystrokesPerHourGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Keystrokes per Hour Calculator?
      </h2>
      <p className={p}>
        A converter between words per minute (WPM), keystrokes per minute (KPM),
        and keystrokes per hour (KPH) using a configurable keystrokes-per-word
        factor (default 5).
      </p>

      <h2 id="kph-mean" className={h2}>
        What Does KPH Mean?
      </h2>
      <p className={p}>
        Keystrokes per hour—how many standardized keystrokes you produce in one
        hour at a steady rate.
      </p>

      <h2 id="kpm" className={h2}>
        What Is Keystrokes per Minute?
      </h2>
      <p className={p}>
        Keystrokes in one minute. KPM = WPM × C, and KPH = KPM × 60.
      </p>

      <h2 id="wpm" className={h2}>
        What Is Words per Minute?
      </h2>
      <p className={p}>
        Standardized words typed each minute. Many tests define one word as five
        characters/keystrokes.
      </p>

      <h2 id="formula-kph" className={h2}>
        Keystrokes per Hour Formula
      </h2>
      <p className={p}>
        <code>KPH = WPM × C × 60</code>. With C = 5, <code>KPH = WPM × 300</code>.
      </p>

      <h2 id="wpm-kpm" className={h2}>
        WPM to KPM Conversion Formula
      </h2>
      <p className={p}>
        <code>KPM = WPM × C</code>. Example: 18 × 5 = 90 KPM.
      </p>

      <h2 id="kpm-kph" className={h2}>
        KPM to KPH Conversion Formula
      </h2>
      <p className={p}>
        <code>KPH = KPM × 60</code>. Example: 90 × 60 = 5,400 KPH.
      </p>

      <h2 id="wpm-kph" className={h2}>
        How to Convert WPM to KPH
      </h2>
      <p className={p}>
        Multiply by the factor and by 60. 40 WPM → 12,000 KPH; 60 WPM → 18,000
        KPH (C = 5).
      </p>

      <h2 id="kph-wpm" className={h2}>
        How to Convert KPH to WPM
      </h2>
      <p className={p}>
        <code>WPM = KPH ÷ (60 × C)</code>. 8,000 KPH → ≈26.67 WPM; 9,000 → 30
        WPM (C = 5).
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Keystrokes per Hour
      </h2>
      <p className={p}>
        Enter any one of WPM, KPM, or KPH—the calculator fills the other two.
        Change C in Conversion Settings when needed.
      </p>

      <h2 id="five" className={h2}>
        Five Keystrokes per Word Explained
      </h2>
      <p className={p}>
        Five is a convention for fair timing across passages. Real words vary in
        length; physical keypress counts may include modifiers and corrections
        differently.
      </p>

      <h2 id="compare-units" className={h2}>
        WPM vs KPM vs KPH
      </h2>
      <p className={p}>
        Same underlying speed on different clocks/units. Do not plot raw KPH next
        to KPM without scaling.
      </p>

      <h2 id="counting" className={h2}>
        How Keystrokes Are Counted
      </h2>
      <p className={p}>
        Software may count characters, key-down events, or corrected strokes.
        Match the method your assessment uses.
      </p>

      <h2 id="data-entry" className={h2}>
        Typing Speed and Data Entry Jobs
      </h2>
      <p className={p}>
        Some roles discuss KPH alongside accuracy. Always confirm the employer’s
        measurement rules.
      </p>

      <h2 id="assessments" className={h2}>
        Keystrokes per Hour in Data Entry Assessments
      </h2>
      <p className={p}>
        Test vendors may report gross or net rates. This converter does not
        apply error penalties.
      </p>

      <h2 id="improve-speed" className={h2}>
        How to Improve Typing Speed
      </h2>
      <p className={p}>
        Practice technique, timed drills, and accuracy first—then raise pace.
      </p>

      <h2 id="improve-acc" className={h2}>
        How to Improve Typing Accuracy
      </h2>
      <p className={p}>
        Slow enough to reduce errors, review patterns, and keep posture stable.
      </p>

      <h2 id="accuracy-kph" className={h2}>
        Does Typing Accuracy Affect KPH?
      </h2>
      <p className={p}>
        Not in this unit converter. Accuracy affects usable output and net
        scores elsewhere.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Typing Speed
      </h2>
      <p className={p}>
        Time a known passage, count words or keystrokes, then convert with the
        same factor your test uses.
      </p>

      <h2 id="gross-net" className={h2}>
        Difference Between Gross and Net Typing Speed
      </h2>
      <p className={p}>
        Gross ignores errors; net subtracts them. This page converts gross-style
        rates between WPM/KPM/KPH.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Typing Speed Conversion Mistakes
      </h2>
      <p className={p}>
        Forgetting ×60 for hours, mixing factors, or treating KPH and KPM as the
        same number.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Keystrokes per Hour Calculator
      </h2>
      <p className={p}>
        Edit WPM, KPM, or KPH; optionally change C; open estimator, time calc,
        compare, or target progress as needed.
      </p>

      <h2 id="chart" className={h2}>
        Keystrokes per Hour Conversion Chart
      </h2>
      <p className={p}>
        The results panel includes a live table for 10–100 WPM using your current
        factor (default five-keystroke standard).
      </p>

      <h2 id="practice" className={h2}>
        Typing Speed Practice and Improvement
      </h2>
      <p className={p}>
        Short daily sessions beat rare marathon drills. Track KPH or WPM
        consistently with the same factor.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Standardized Typing Speed Conversions
      </h2>
      <p className={p}>
        Conversions assume a constant rate and a chosen C. They are not
        certifications and do not invent hiring benchmarks.
      </p>

      <h2 id="examples" className={h2}>
        Worked Examples
      </h2>
      <p className={p}>
        18 WPM → 90 KPM → 5,400 KPH. 250 KPM → 50 WPM → 15,000 KPH. 60 WPM with C
        = 6 → 360 KPM → 21,600 KPH. 15,000 keystrokes at 7,500 KPH → 2 hours.
        6,000 → 7,500 KPH is a 25% improvement.
      </p>

      <h2 id="kph-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...KPH_FAQS]} />
      </div>
    </article>
  );
}
