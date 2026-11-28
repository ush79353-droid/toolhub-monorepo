import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BATHROOM_MIRROR_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function BathroomMirrorGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Bathroom Mirror Size Calculator – Find the Right Mirror for Your Vanity
      </h2>
      <p className={p}>
        Estimate circular, rectangular, or double-mirror sizes from vanity width,
        vanity height, and ceiling height. Results are design guidelines—not
        building, electrical, or accessibility code.
      </p>

      <h2 id="what" className={h2}>
        What Is a Bathroom Mirror Size Calculator?
      </h2>
      <p className={p}>
        A planning tool that converts vanity and room measurements into suggested
        mirror width, height or diameter, and mounting heights.
      </p>

      <h2 id="why" className={h2}>
        Why Bathroom Mirror Size Matters
      </h2>
      <p className={p}>
        Proportion affects how balanced the vanity looks and how much reflection
        you get while grooming. Oversized mirrors can crowd lights; undersized
        mirrors can feel sparse.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose the Right Bathroom Mirror
      </h2>
      <p className={p}>
        Measure the vanity and ceiling, decide single vs double, pick circular or
        rectangular, then adjust gaps for faucets and sconces.
      </p>

      <h2 id="how-wide" className={h2}>
        How Wide Should a Bathroom Mirror Be?
      </h2>
      <p className={p}>
        A common guideline is vanity width minus side margins: Wm = Wv − 2M.
        Default M ≈ 2 inches each side is illustrative.
      </p>

      <h2 id="wider" className={h2}>
        Should a Mirror Be Wider Than the Vanity?
      </h2>
      <p className={p}>
        Some designs overhang the cabinet; many stay slightly narrower. This
        calculator defaults to margins that keep the mirror within the vanity
        width.
      </p>

      <h2 id="how-tall" className={h2}>
        How High Should a Bathroom Mirror Be?
      </h2>
      <p className={p}>
        Preferred height may follow an aspect ratio × width, capped by available
        vertical space after the vanity gap and ceiling clearance.
      </p>

      <h2 id="above" className={h2}>
        How High Above the Vanity Should a Mirror Hang?
      </h2>
      <p className={p}>
        Bottom height Bm = vanity height + gap. Raise the gap for tall faucets or
        thick backsplashes.
      </p>

      <h2 id="from-floor" className={h2}>
        Bathroom Mirror Height from the Floor
      </h2>
      <p className={p}>
        The tool reports bottom, center, and top heights from the floor so you
        can mark studs and check sightlines.
      </p>

      <h2 id="single" className={h2}>
        Bathroom Mirror Size for a Single Vanity
      </h2>
      <p className={p}>
        Use circular or rectangular mode with one mirror centered on the vanity
        (or on a provided sink-center fraction).
      </p>

      <h2 id="double" className={h2}>
        Bathroom Mirror Size for a Double Vanity
      </h2>
      <p className={p}>
        Each mirror width = (Wv − 2M − gap)/2. Choose rectangular or circular
        pairs and optional sink centers.
      </p>

      <h2 id="round-rect" className={h2}>
        Round vs. Rectangular Bathroom Mirrors
      </h2>
      <p className={p}>
        Circles are limited by the smaller of width budget and Hmax. Rectangles
        can use different width and height.
      </p>

      <h2 id="measure-w" className={h2}>
        How to Measure Bathroom Vanity Width
      </h2>
      <p className={p}>
        Measure outer cabinet or countertop width left to right. Enter that as
        vanity width.
      </p>

      <h2 id="measure-c" className={h2}>
        How to Measure Bathroom Ceiling Height
      </h2>
      <p className={p}>
        Measure finished floor to ceiling. Ceiling must exceed vanity height or
        the layout is invalid.
      </p>

      <h2 id="calc-w" className={h2}>
        How to Calculate Mirror Width
      </h2>
      <p className={p}>
        Single: Wm = Wv − 2M. Double: each = (Wv − 2M − Gh)/2.
      </p>

      <h2 id="calc-h" className={h2}>
        How to Calculate Mirror Height
      </h2>
      <p className={p}>
        H preferred = R × Wm; Hm = min(preferred, Hmax) where Hmax = Hc − Bm − C.
      </p>

      <h2 id="calc-d" className={h2}>
        How to Calculate Circular Mirror Diameter
      </h2>
      <p className={p}>
        D = min(Wv − 2M, Hmax). Warnings note whether width or height limited D.
      </p>

      <h2 id="calc-gap" className={h2}>
        How to Calculate Double-Mirror Spacing
      </h2>
      <p className={p}>
        Set the gap between mirrors (default 4 inches illustrative), then solve
        for each mirror’s remaining width share.
      </p>

      <h2 id="proportions" className={h2}>
        Bathroom Mirror Proportions
      </h2>
      <p className={p}>
        Aspect ratio R ≈ 1.2 is a portrait-leaning starting point. Lower R for
        wider looks; raise R only if Hmax allows.
      </p>

      <h2 id="clearance" className={h2}>
        Mirror Clearance Above a Vanity
      </h2>
      <p className={p}>
        Leave room for faucets and cleaning. Actual ceiling clearance is Hc −
        top of mirror.
      </p>

      <h2 id="placement" className={h2}>
        Bathroom Mirror Placement
      </h2>
      <p className={p}>
        Center on the vanity or sinks, keep side margins for sconces, and verify
        electrical boxes before drilling.
      </p>

      <h2 id="small" className={h2}>
        Choosing Mirror Size for Small Bathrooms
      </h2>
      <p className={p}>
        Prioritize clearance and lighting. Slightly smaller mirrors often look
        cleaner in tight powder rooms.
      </p>

      <h2 id="large" className={h2}>
        Choosing Mirrors for Large Bathrooms
      </h2>
      <p className={p}>
        Wide vanities may suit one large mirror or a double pair. Use min/max
        width caps in advanced settings if needed.
      </p>

      <h2 id="frame" className={h2}>
        Frameless vs. Framed Mirrors
      </h2>
      <p className={p}>
        Frames add outer dimensions—measure the framed overall size when buying,
        not only the glass.
      </p>

      <h2 id="lighting" className={h2}>
        Mirror Placement with Vanity Lighting
      </h2>
      <p className={p}>
        Reserve margin or center gap for sconces. Do not treat aesthetic spacing
        as a substitute for electrical code clearances.
      </p>

      <h2 id="fixtures" className={h2}>
        Mirror Placement Near Wall Fixtures
      </h2>
      <p className={p}>
        Keep clear of outlets, switches, and medicine cabinets. Measure
        obstacles before finalizing width.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Bathroom Mirror Sizing Mistakes
      </h2>
      <p className={p}>
        Ignoring faucet height, assuming any circle fits, using bag/store size
        without measuring, and treating guidelines as code.
      </p>

      <h2 id="install" className={h2}>
        Installation Considerations
      </h2>
      <p className={p}>
        Use appropriate anchors or studs, level carefully, and follow the
        manufacturer’s weight limits. Hire a professional when unsure.
      </p>

      <h2 id="before-buy" className={h2}>
        Measuring Before Purchasing a Mirror
      </h2>
      <p className={p}>
        Tape the recommended rectangle or circle on the wall. Confirm
        sightlines for household users of different heights.
      </p>

      <h2 id="example" className={h2}>
        Bathroom Mirror Size Calculation Example
      </h2>
      <p className={p}>
        Vanity 36×34 in, ceiling 96 in, margins 2 in, gap 6 in, clearance 8 in,
        R=1.2 → width 32 in, height 38.4 in, bottom 40 in, top 78.4 in, actual
        clearance 17.6 in.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link href="/tools/curtain-size-calculator" className="text-primary">
            Curtain Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/tablecloth-size-calculator" className="text-primary">
            Tablecloth Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/bag-calculator" className="text-primary">
            Bag Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/balloon-arch-calculator" className="text-primary">
            Balloon Arch Calculator
          </Link>
        </li>
      </ul>

      <h2 id="bm-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BATHROOM_MIRROR_FAQS]} />
      </div>
    </article>
  );
}
