import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SOFA_SIZE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SofaSizeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Sofa Size Calculator?
      </h2>
      <p className={p}>
        Estimate sofa dimensions, usable seat width, footprint, room fit, and
        preliminary doorway/route clearances before you buy—without treating
        results as manufacturer specs or delivery guarantees.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Sofa Size Calculator
      </h2>
      <p className={p}>
        Pick a sofa type for starter values, edit measurements, optionally add
        room and delivery inputs, then review seating, coverage, orientations,
        and diagrams.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure a Sofa
      </h2>
      <p className={p}>
        Use a tape from outermost points for width and depth, floor to top for
        height, and separate seat height/depth and arm widths.
      </p>

      <h2 id="width" className={h2}>
        How to Measure Sofa Width
      </h2>
      <p className={p}>
        Overall width spans left outer arm to right outer arm.
      </p>

      <h2 id="depth" className={h2}>
        How to Measure Sofa Depth
      </h2>
      <p className={p}>
        Overall depth is frontmost to rearmost point, including cushions that
        protrude.
      </p>

      <h2 id="height" className={h2}>
        How to Measure Sofa Height
      </h2>
      <p className={p}>
        Floor to the tallest back or cushion peak.
      </p>

      <h2 id="seat-width" className={h2}>
        How to Calculate Usable Seat Width
      </h2>
      <p className={p}>
        W_seat = W_overall − W_arm,left − W_arm,right. Example: 220 − 15 − 15 =
        190 cm.
      </p>

      <h2 id="standard" className={h2}>
        Standard Sofa Sizes Explained
      </h2>
      <p className={p}>
        Published “standard” ranges are market averages. Always verify the SKU
        you intend to buy.
      </p>

      <h2 id="loveseat" className={h2}>
        Loveseat vs Two-Seater Sofa
      </h2>
      <p className={p}>
        Terms overlap; loveseats are usually shorter two-person pieces.
        Compare actual W×D rather than names alone.
      </p>

      <h2 id="three" className={h2}>
        Three-Seater Sofa Dimensions
      </h2>
      <p className={p}>
        Often ~180–230 cm wide with ~60 cm of usable seat per person when arms
        are typical—capacity is a floor estimate, not a hard rule.
      </p>

      <h2 id="sectional" className={h2}>
        Sectional Sofa Dimensions
      </h2>
      <p className={p}>
        Sum module footprints and subtract shared corner overlaps.
      </p>

      <h2 id="lshape" className={h2}>
        L-Shaped Sofa Measurements
      </h2>
      <p className={p}>
        Enter each leg’s width/depth and the overlap rectangle so area is not
        double-counted.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose a Sofa for Your Room
      </h2>
      <p className={p}>
        Balance conversation distance, TV viewing, door swings, and walking
        paths—not only maximum width that “fits on paper.”
      </p>

      <h2 id="clearance" className={h2}>
        How Much Space Should You Leave Around a Sofa?
      </h2>
      <p className={p}>
        Many layouts aim for roughly 30–60 cm walkways; tighter rooms may force
        limited-clearance placements.
      </p>

      <h2 id="vs-room" className={h2}>
        Sofa Size vs Room Size
      </h2>
      <p className={p}>
        Check both orientations after subtracting wall clearances from room
        length and width.
      </p>

      <h2 id="coverage" className={h2}>
        How to Calculate Sofa Floor Coverage
      </h2>
      <p className={p}>
        Coverage % = (A_sofa / A_room) × 100. Remaining area = A_room − A_sofa −
        other furniture (total area, not necessarily contiguous).
      </p>

      <h2 id="door" className={h2}>
        How to Measure Doorways for Sofa Delivery
      </h2>
      <p className={p}>
        Clear opening width/height minus frame clearance. A basic dimensional
        pass still needs route checks for turns.
      </p>

      <h2 id="hall" className={h2}>
        How to Measure Hallways
      </h2>
      <p className={p}>
        Width and height for straight runs; corners need extra geometry.
      </p>

      <h2 id="stairs" className={h2}>
        Sofa Delivery Through Staircases
      </h2>
      <p className={p}>
        Stair width, headroom, and landings matter; railings and pitch often
        dominate—treat results as preliminary.
      </p>

      <h2 id="elev" className={h2}>
        Measuring an Elevator for Sofa Delivery
      </h2>
      <p className={p}>
        Door opening and cabin interior are separate constraints; both must
        clear in some orientation.
      </p>

      <h2 id="depth-choice" className={h2}>
        How to Choose Sofa Depth
      </h2>
      <p className={p}>
        Compact depths preserve walkways; deep lounge seats need more room in
        front.
      </p>

      <h2 id="seat-h" className={h2}>
        Seat Height and Seating Comfort
      </h2>
      <p className={p}>
        Seat height affects ease of sitting/standing; it must not exceed overall
        height.
      </p>

      <h2 id="units" className={h2}>
        Sofa Sizes in Inches vs Centimeters
      </h2>
      <p className={p}>
        1 in = 2.54 cm exactly. This calculator stores SI meters internally.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Sofa Measurement Mistakes
      </h2>
      <p className={p}>
        Ignoring arms, measuring cushions only, forgetting packing crates, or
        assuming doorway fit equals apartment-route fit.
      </p>

      <h2 id="examples" className={h2}>
        Practical Sofa Sizing Examples
      </h2>
      <p className={p}>
        220 × 90 cm sofa → 1.98 m² footprint. With 15 cm arms, usable seat =
        190 cm → ≈63.3 cm per person across three seats.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/how-many-tables-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            How Many Tables Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/belt-size-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Belt Size Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/roll-length-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Roll Length Calculator
          </Link>
        </li>
      </ul>

      <h2 id="ss-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SOFA_SIZE_FAQS]} />
      </div>
    </article>
  );
}
