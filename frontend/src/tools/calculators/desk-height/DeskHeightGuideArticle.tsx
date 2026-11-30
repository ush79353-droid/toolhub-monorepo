import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DESK_HEIGHT_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function DeskHeightGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Desk Height Calculator?
      </h2>
      <p className={p}>
        A desk height calculator estimates starting chair, desk, and monitor
        positions for sitting or standing work. Results are ergonomic starting
        points—not guaranteed optimal setups or medical advice.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Desk Height
      </h2>
      <p className={p}>
        Best practice: Desk surface ≈ elbow height above the floor − keyboard
        thickness. Without a measurement, Omega Desk Height v1 estimates sitting
        elbow ≈ 0.42× stature and standing elbow ≈ 0.63× stature.
      </p>

      <h2 id="sitting" className={h2}>
        Recommended Desk Height for Sitting
      </h2>
      <p className={p}>
        Aim for a keyboard height near seated elbow height with feet supported
        and shoulders relaxed. Example: seated elbow 68 cm, keyboard 2 cm →
        about 66 cm desk surface.
      </p>

      <h2 id="standing" className={h2}>
        Recommended Desk Height for Standing
      </h2>
      <p className={p}>
        Place the keyboard near standing elbow height. Fine-tune until wrists
        stay comfortable and shoulders do not shrug.
      </p>

      <h2 id="elbow" className={h2}>
        How to Measure Your Elbow Height
      </h2>
      <p className={p}>
        Sit or stand as you work, bend elbows about 90°, and measure from the
        floor to the underside of the forearm where it would rest for typing.
        Use that value in Advanced measurements.
      </p>

      <h2 id="chair" className={h2}>
        How to Determine Correct Chair Height
      </h2>
      <p className={p}>
        Feet on the floor or footrest; thighs supported. Lower-leg (floor to
        underside of knee) is a useful reference. The default estimate uses
        about 0.25× stature as a popliteal heuristic range.
      </p>

      <h2 id="monitor" className={h2}>
        Monitor Height and Eye Position
      </h2>
      <p className={p}>
        Place the top of the visible area near eye level or slightly below.
        Progressive lenses and multi-monitor layouts may need different
        placements—adjust for your eyes, not a single rule.
      </p>

      <h2 id="keyboard" className={h2}>
        Correct Keyboard and Mouse Position
      </h2>
      <p className={p}>
        Keep keyboard and mouse at roughly the same height near the body so
        wrists stay close to neutral and shoulders stay down.
      </p>

      <h2 id="sit-vs-stand" className={h2}>
        Sitting vs Standing Desk Ergonomics
      </h2>
      <p className={p}>
        Both postures can work. Alternating and avoiding long static positions
        often matters more than choosing only one all day.
      </p>

      <h2 id="setup" className={h2}>
        How to Set Up an Ergonomic Workstation
      </h2>
      <p className={p}>
        Set chair first (feet/thighs), then desk to elbows, then monitor to
        eyes. Recheck after changing shoes or adding a laptop stand.
      </p>

      <h2 id="standard" className={h2}>
        Standard Desk Height vs Adjustable Desk Height
      </h2>
      <p className={p}>
        Fixed desks near 72–76 cm fit some adults. Sit-stand desks help when
        sitting and standing midpoints both fall inside the travel range—use
        the fit checker.
      </p>

      <h2 id="tall" className={h2}>
        Desk Height for Tall People
      </h2>
      <p className={p}>
        Taller stature usually needs higher chair and desk midpoints. Confirm
        with elbow measurements and check that adjustable desks reach high
        enough for standing.
      </p>

      <h2 id="short" className={h2}>
        Desk Height for Shorter People
      </h2>
      <p className={p}>
        Lower desks or keyboard trays help. Footrests are useful when a shared
        desk cannot drop far enough.
      </p>

      <h2 id="footrest" className={h2}>
        Desk Height and Footrests
      </h2>
      <p className={p}>
        If raising the chair for desk clearance lifts your feet, add a footrest
        so thighs and lower back stay comfortable.
      </p>

      <h2 id="kids" className={h2}>
        Desk Height for Children and Teenagers
      </h2>
      <p className={p}>
        Prefer measured elbow and seat heights. Supervise setups and
        re-measure as they grow; adult ratios are only rough guides.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose a Height-Adjustable Desk
      </h2>
      <p className={p}>
        Compare the manufacturer min/max to your sitting and standing desk
        estimates (and those of other household users). Height alone does not
        prove full ergonomic suitability.
      </p>

      <h2 id="chart" className={h2}>
        Desk Height Conversion Chart
      </h2>
      <p className={p}>
        1 in = 2.54 cm exactly. Example: 70 cm ≈ 27.6 in; 105 cm ≈ 41.3 in.
        Switch units in the calculator without resetting valid height.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Desk Setup Mistakes
      </h2>
      <p className={p}>
        Desk too high (shrugged shoulders), monitor too high or low, dangling
        feet, reaching for mouse, and standing all day without movement.
      </p>

      <h2 id="standing-limits" className={h2}>
        Benefits and Limitations of Standing Desks
      </h2>
      <p className={p}>
        Standing can add variety and reduce uninterrupted sitting. It does not
        automatically burn large calories or prevent injury—comfort and
        movement still matter.
      </p>

      <h2 id="checklist" className={h2}>
        Practical Workstation Adjustment Checklist
      </h2>
      <p className={p}>
        Feet supported → chair height → desk/keyboard at elbows → monitor near
        eye level → soft lighting → change posture on a schedule that works for
        you.
      </p>

      <h2 id="dh-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...DESK_HEIGHT_FAQS]} />
      </div>
    </article>
  );
}
