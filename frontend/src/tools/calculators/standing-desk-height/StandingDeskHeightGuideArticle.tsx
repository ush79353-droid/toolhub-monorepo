import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { STANDING_DESK_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function StandingDeskHeightGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Standing Desk Height Calculator?
      </h2>
      <p className={p}>
        It estimates a starting standing (and optional sitting) desk height from
        your measurements and can illustrate MET-based standing calorie
        estimates. Results are starting points—not medical prescriptions.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Calculator Work?
      </h2>
      <p className={p}>
        Measured elbow height is preferred. Otherwise elbow ≈ stature × 0.63,
        then personal offsets apply. Calories use MET × kg × hours.
      </p>

      <h2 id="calc-height" className={h2}>
        How to Calculate Standing Desk Height
      </h2>
      <p className={p}>
        Desk start ≈ standing elbow height (+ adjustment). Example estimate: 170
        cm × 0.63 = 107.1 cm.
      </p>

      <h2 id="measure-elbow" className={h2}>
        How to Measure Standing Elbow Height
      </h2>
      <p className={p}>
        Stand as you work, bend elbows about 90°, and measure floor to the
        underside of the forearm where the desk surface would sit.
      </p>

      <h2 id="formula" className={h2}>
        Standing Desk Height Formula
      </h2>
      <p className={p}>
        Recommended ≈ measured or estimated elbow height + personal adjustment
        (cm).
      </p>

      <h2 id="by-height" className={h2}>
        Standing Desk Height by Body Height
      </h2>
      <p className={p}>
        The comparison table multiplies stature by 0.63 for illustrative starts
        only.
      </p>

      <h2 id="adjust" className={h2}>
        How to Adjust Your Standing Desk
      </h2>
      <p className={p}>
        Raise/lower until shoulders drop and wrists stay neutral while typing.
      </p>

      <h2 id="correct" className={h2}>
        What Is the Correct Standing Desk Height?
      </h2>
      <p className={p}>
        The one that keeps you comfortable for your task—not a single universal
        number.
      </p>

      <h2 id="inches" className={h2}>
        Standing Desk Height in Inches
      </h2>
      <p className={p}>
        Results show cm and inches (1 in = 2.54 cm) plus feet/inches.
      </p>

      <h2 id="cm" className={h2}>
        Standing Desk Height in Centimeters
      </h2>
      <p className={p}>Internal math uses centimeters for consistency.</p>

      <h2 id="monitor" className={h2}>
        How to Position Your Monitor
      </h2>
      <p className={p}>
        Arm’s length away; top near eye level; slight downward gaze.
      </p>

      <h2 id="keyboard" className={h2}>
        How to Position Your Keyboard
      </h2>
      <p className={p}>Near elbow height with relaxed shoulders.</p>

      <h2 id="mouse" className={h2}>
        How to Position Your Mouse
      </h2>
      <p className={p}>Beside the keyboard at the same height; avoid reaching up.</p>

      <h2 id="sit-vs-stand" className={h2}>
        Sitting Desk Height vs. Standing Desk Height
      </h2>
      <p className={p}>
        Sitting uses seat height + seated elbow height. Standing uses standing
        elbow height. Do not mix formulas.
      </p>

      <h2 id="workstation" className={h2}>
        How to Set Up an Ergonomic Workstation
      </h2>
      <p className={p}>
        Align desk, chair, monitor, and input devices; keep feet supported;
        change posture regularly.
      </p>

      <h2 id="posture" className={h2}>
        Recommended Standing Posture
      </h2>
      <p className={p}>
        Soft knees, weight shifting allowed, neutral spine, relaxed shoulders.
      </p>

      <h2 id="how-long" className={h2}>
        How Long Should You Stand at Your Desk?
      </h2>
      <p className={p}>
        Build gradually. Use the schedule section to plan sit/stand blocks—not a
        fixed medical ratio.
      </p>

      <h2 id="sit-or-stand" className={h2}>
        Sitting vs. Standing Desk
      </h2>
      <p className={p}>
        Choose based on tasks and comfort. Movement usually matters more than
        picking one posture forever.
      </p>

      <h2 id="benefits" className={h2}>
        Potential Benefits and Limitations of Standing Desks
      </h2>
      <p className={p}>
        May encourage movement variety; can cause fatigue if overused or poorly
        set. Evidence for large health claims is mixed.
      </p>

      <h2 id="calories" className={h2}>
        Calories Burned While Standing
      </h2>
      <p className={p}>
        Modest vs sitting for the same hours. Not a substitute for exercise.
      </p>

      <h2 id="calc-cal" className={h2}>
        How to Calculate Standing Calories
      </h2>
      <p className={p}>
        kcal ≈ MET × body weight (kg) × hours. Defaults: standing 1.5 MET,
        sitting comparison 1.3 MET.
      </p>

      <h2 id="cal-compare" className={h2}>
        Standing vs. Sitting Calorie Expenditure
      </h2>
      <p className={p}>
        Extra ≈ (1.5 − 1.3) × kg × hours. Example: 70 kg × 3 h → 42 kcal extra;
        total standing 315 kcal.
      </p>

      <h2 id="alternate" className={h2}>
        How to Alternate Between Sitting and Standing
      </h2>
      <p className={p}>
        Start with short standing intervals and stretch or walk on breaks.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Standing Desk Setup Mistakes
      </h2>
      <p className={p}>
        Ignoring elbow height, locking knees, standing all day, and placing the
        monitor too high.
      </p>

      <h2 id="examples" className={h2}>
        Standing Desk Height Examples
      </h2>
      <p className={p}>
        150→94.5, 160→100.8, 170→107.1, 180→113.4, 190→119.7, 200→126.0 cm at
        ratio 0.63.
      </p>

      <h2 id="tips" className={h2}>
        Adjustable Standing Desk Tips
      </h2>
      <p className={p}>
        Save sit and stand presets, recheck after shoe changes, and listen to
        discomfort early.
      </p>

      <h2 id="sdh-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...STANDING_DESK_FAQS]} />
      </div>
    </article>
  );
}
