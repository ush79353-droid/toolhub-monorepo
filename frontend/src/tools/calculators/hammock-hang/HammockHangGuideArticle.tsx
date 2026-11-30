import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HAMMOCK_HANG_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function HammockHangGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Hammock Hang Calculator?
      </h2>
      <p className={p}>
        A planning tool that estimates anchor height, suspension length, sag, and
        idealized static line tension from spacing, ridgeline, hang angle, sit
        height, and occupant weight.
      </p>

      <h2 id="how-hang" className={h2}>
        How to Hang a Hammock
      </h2>
      <ul className={ul}>
        <li>Choose healthy anchors and wide straps.</li>
        <li>Set a workable spacing greater than ridgeline length.</li>
        <li>Attach suspension at a moderate angle from horizontal.</li>
        <li>Check ground clearance while seated and swinging gently.</li>
      </ul>

      <h2 id="angle" className={h2}>
        What Is a Hammock Hang Angle?
      </h2>
      <p className={p}>
        The angle between each suspension line and the horizontal. Shallower
        angles lengthen the horizontal reach and raise theoretical tension.
      </p>

      <h2 id="thirty" className={h2}>
        Why Is a 30-Degree Hang Angle Commonly Recommended?
      </h2>
      <p className={p}>
        Around 30° often balances comfort and manageable tension for many
        gathered-end hangs. It is a starting heuristic, not a certified rule.
      </p>

      <h2 id="spacing" className={h2}>
        How Far Apart Should Hammock Anchors Be?
      </h2>
      <p className={p}>
        Far enough for your ridgeline plus two suspension runs at your chosen
        angle. Example default: 15 ft spacing with an 8.3 ft ridgeline.
      </p>

      <h2 id="strap-height" className={h2}>
        How High Should Hammock Straps Be?
      </h2>
      <p className={p}>
        High enough that sit height + estimated fabric sag + vertical drop from
        the angle clears the ground safely.
      </p>

      <h2 id="suspension-len" className={h2}>
        How to Calculate Hammock Suspension Length
      </h2>
      <p className={p}>
        Horizontal per side = (spacing − ridgeline) / 2. Length = horizontal /
        cos(θ).
      </p>

      <h2 id="anchor-height" className={h2}>
        How to Calculate Hammock Anchor Height
      </h2>
      <p className={p}>
        Anchor height ≈ preferred sit height + √((L/2)² − (R/2)²) +
        horizontal·tan(θ), under this symmetrical model.
      </p>

      <h2 id="tension" className={h2}>
        How to Calculate Hammock Tension
      </h2>
      <p className={p}>
        Idealized static tension per line: T = W / (2·sin θ), with W = mass ×
        9.80665 N. Real loads can be higher when you sit hard or bounce.
      </p>

      <h2 id="sag" className={h2}>
        What Is Hammock Sag?
      </h2>
      <p className={p}>
        The drop from attachment/ridgeline height to the lowest fabric point.
        Here it is estimated from hammock vs ridgeline lengths.
      </p>

      <h2 id="ridgeline" className={h2}>
        What Is a Hammock Ridgeline?
      </h2>
      <p className={p}>
        A fixed cord between ends that sets gathered length so the hang feels
        consistent. Ridgeline ratio = R / L (often ~83% in demos).
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Hammock Length
      </h2>
      <p className={p}>
        Use the manufacturer’s listed length or measure gathered end to end the
        same way every time.
      </p>

      <h2 id="sit-height" className={h2}>
        How to Determine Sitting Height
      </h2>
      <p className={p}>
        Pick a clearance that lets you sit and exit safely—often near knee
        height, adjusted for ground slope and underbrush.
      </p>

      <h2 id="trees" className={h2}>
        Hammock Setup Between Two Trees
      </h2>
      <p className={p}>
        Prefer live, sturdy trees; use wide straps; never wrap thin cord that
        cuts bark.
      </p>

      <h2 id="posts" className={h2}>
        Hammock Setup Between Posts
      </h2>
      <p className={p}>
        Confirm posts and fasteners are rated for tension and lateral load.
        Geometry still follows the same angle math.
      </p>

      <h2 id="units" className={h2}>
        Metric vs. Imperial Hammock Measurements
      </h2>
      <p className={p}>
        Switch units freely; the engine converts physical quantities (ft ↔ m, lb
        ↔ kg, N ↔ lbf).
      </p>

      <h2 id="safety" className={h2}>
        Hammock Installation Safety
      </h2>
      <ul className={ul}>
        <li>Follow gear ratings and inspect before each use.</li>
        <li>Avoid fragile trees and excessive height.</li>
        <li>Expect higher loads than static estimates when moving.</li>
      </ul>

      <h2 id="mistakes" className={h2}>
        Common Hammock Hanging Mistakes
      </h2>
      <ul className={ul}>
        <li>Spacing shorter than the ridgeline</li>
        <li>Near-flat ultra-tight hangs</li>
        <li>Ignoring ground obstacles under the sit point</li>
      </ul>

      <h2 id="tips" className={h2}>
        Tips for a Comfortable Hammock Setup
      </h2>
      <p className={p}>
        Start near 30°, set a modest sit height, keep a structural ridgeline, and
        fine-tune on site.
      </p>

      <h2 id="how-to" className={h2}>
        How to Use the Hammock Hang Calculator
      </h2>
      <p className={p}>
        Enter spacing, sit height, weight, hammock and ridgeline lengths, and
        angle. Read anchor height, suspension length, and tension, then review
        the schematic and angle comparison table.
      </p>

      <h2 id="hh-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...HAMMOCK_HANG_FAQS]} />
      </div>
    </article>
  );
}
