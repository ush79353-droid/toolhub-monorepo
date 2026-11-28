import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BLIND_SIZE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function BlindSizeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Blind Size Calculator – Measure Windows for Accurate Blind Orders
      </h2>
      <p className={p}>
        Calculate inside- and outside-mount ordering dimensions from multiple
        width and height measurements. Manufacturer deduction rules always
        override generic shortcuts—never assume a universal clearance cut.
      </p>

      <h2 id="what" className={h2}>
        What Is a Blind Size Calculator?
      </h2>
      <p className={p}>
        A measurement aid that converts recess or opening readings into
        recommended ordering width and height, with optional overlap, recess,
        and squareness checks.
      </p>

      <h2 id="what-blind" className={h2}>
        What Is a Window Blind?
      </h2>
      <p className={p}>
        A window covering with a headrail and movable fabric, slats, or vanes
        used for light control and privacy. Sizing depends on mount style and
        product hardware—not only the glass size.
      </p>

      <h2 id="types" className={h2}>
        Types of Window Blinds
      </h2>
      <p className={p}>
        Roller, Venetian, vertical, Roman, cellular, wood, faux wood, zebra, and
        pleated systems each have different depth, stack, and light-gap
        behaviors. Enter product-specific depths when known.
      </p>

      <h2 id="mount" className={h2}>
        Inside Mount vs. Outside Mount
      </h2>
      <p className={p}>
        Inside mounts sit in the recess; outside mounts cover the opening with
        overlaps. Switch mount type in the calculator to change formulas and
        inputs.
      </p>

      <h2 id="how-measure" className={h2}>
        How to Measure Windows for Blinds
      </h2>
      <p className={p}>
        Use a steel tape. Record three widths and three heights for inside
        mounts. For outside mounts, measure the opening then add preferred
        overlaps.
      </p>

      <h2 id="measure-w" className={h2}>
        Measuring Window Width
      </h2>
      <p className={p}>
        Measure top, middle, and bottom. Inside-mount planning uses Wmin =
        min(Wt, Wm, Wb). Example: min(35.25, 35.00, 34.875) = 34.875 in.
      </p>

      <h2 id="measure-h" className={h2}>
        Measuring Window Height
      </h2>
      <p className={p}>
        Measure left, center, and right. A common inside-mount practice is Hmax =
        max(Hl, Hc, Hr). Confirm whether your product wants max, min, or another
        rule.
      </p>

      <h2 id="multi" className={h2}>
        Why Multiple Measurements Matter
      </h2>
      <p className={p}>
        Openings are often out of square. Width variation ΔW = max − min
        highlights uneven recesses that a single measurement would miss.
      </p>

      <h2 id="inside-calc" className={h2}>
        How to Calculate Inside-Mount Blind Size
      </h2>
      <p className={p}>
        Use Wmin and (typically) Hmax. If the manufacturer deducts clearance,
        order the measured width. Only subtract a manual deduction when the
        order form asks for finished manufactured width.
      </p>

      <h2 id="outside-calc" className={h2}>
        How to Calculate Outside-Mount Blind Size
      </h2>
      <p className={p}>
        Wblind = Wopening + Ol + Or. Hblind = Hopening + Ot + Ob. Example: 36 +
        1.5 + 1.5 = 39 in wide; 60 + 3 + 2 = 65 in tall.
      </p>

      <h2 id="deduction" className={h2}>
        Blind Width Deduction Explained
      </h2>
      <p className={p}>
        A deduction is a documented reduction from the recess measurement to the
        finished product width. It is product-specific—not a global constant.
      </p>

      <h2 id="mfr" className={h2}>
        Understanding Manufacturer Deductions
      </h2>
      <p className={p}>
        Distinguish window opening width, ordering width, manufactured width, and
        fabric width. Fabric can be narrower than the headrail on some rollers.
      </p>

      <h2 id="formulas" className={h2}>
        Blind Size Calculation Formulas
      </h2>
      <p className={p}>
        Inside: Wmin, Hmax, ΔW, ΔH. Outside: opening plus overlaps. Optional: ΔD =
        |D1 − D2| for diagonal checks.
      </p>

      <h2 id="standard" className={h2}>
        Standard Blind Sizes
      </h2>
      <p className={p}>
        Ready-made sizes are illustrative in this tool unless you supply a real
        catalog. Always verify stock dimensions and trim limits.
      </p>

      <h2 id="custom" className={h2}>
        Custom Blind Sizes
      </h2>
      <p className={p}>
        Custom orders follow your measured (and manufacturer-adjusted) width and
        height, often in 1/8 in or metric increments.
      </p>

      <h2 id="roller" className={h2}>
        How to Measure Roller Blinds
      </h2>
      <p className={p}>
        Confirm whether the order form wants recess width or finished fabric
        width, and whether brackets share the measured width.
      </p>

      <h2 id="venetian" className={h2}>
        How to Measure Venetian Blinds
      </h2>
      <p className={p}>
        Account for headrail depth and raised-slat stack height as well as width
        and drop.
      </p>

      <h2 id="vertical" className={h2}>
        How to Measure Vertical Blinds
      </h2>
      <p className={p}>
        Track length and vane drop may need end clearances. Use the brand’s
        vertical-blind worksheet.
      </p>

      <h2 id="roman" className={h2}>
        How to Measure Roman Blinds
      </h2>
      <p className={p}>
        Fold stack depth when raised can obstruct handles—check recess depth and
        outside-mount alternatives.
      </p>

      <h2 id="recess" className={h2}>
        Window Recess Depth
      </h2>
      <p className={p}>
        Compare available depth to the manufacturer’s required depth. Statuses:
        meets requirement, insufficient, or unknown without specs.
      </p>

      <h2 id="clearance" className={h2}>
        Minimum Mounting Clearance
      </h2>
      <p className={p}>
        Brackets, cranks, and handles need space. Enter clearances from the
        installation guide rather than guessing.
      </p>

      <h2 id="gaps" className={h2}>
        Light Gaps and Blind Coverage
      </h2>
      <p className={p}>
        Inside mounts often leave small side gaps. Outside mounts with larger
        overlaps reduce edge light for blackout goals.
      </p>

      <h2 id="uneven" className={h2}>
        How to Measure Uneven Windows
      </h2>
      <p className={p}>
        Record all six readings, report ΔW/ΔH, and follow out-of-square guidance
        from the manufacturer before forcing a standard product.
      </p>

      <h2 id="square" className={h2}>
        How to Check Window Squareness
      </h2>
      <p className={p}>
        Compare diagonals. Equal diagonals help but do not prove perfect right
        angles for every irregular quadrilateral. Use documented tolerances.
      </p>

      <h2 id="bay" className={h2}>
        Measuring for Bay Windows
      </h2>
      <p className={p}>
        Measure each bay section separately. Corner posts and angled returns need
        product-specific templates.
      </p>

      <h2 id="bath" className={h2}>
        Measuring for Bathroom Blinds
      </h2>
      <p className={p}>
        Mind humidity-rated materials and obstruction from towel bars. Moisture
        does not change the width/height formulas.
      </p>

      <h2 id="kitchen" className={h2}>
        Measuring for Kitchen Blinds
      </h2>
      <p className={p}>
        Watch for sinks, tile returns, and window cranks that reduce usable
        recess depth.
      </p>

      <h2 id="blackout" className={h2}>
        Measuring for Bedroom Blackout Blinds
      </h2>
      <p className={p}>
        Prefer outside mounts or side channels when available. Overlaps are
        preferences you can tune in the calculator.
      </p>

      <h2 id="ready" className={h2}>
        Choosing Between Ready-Made and Custom Blinds
      </h2>
      <p className={p}>
        Ready-made can work when a stock size covers your ordering dimensions
        without unsafe upsizing. Custom fits irregular openings more closely.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Window Measurement Mistakes
      </h2>
      <p className={p}>
        Measuring once, rounding width up for inside mounts, inventing
        deductions, and ignoring frame extras are frequent errors.
      </p>

      <h2 id="prep" className={h2}>
        Blind Installation Preparation
      </h2>
      <p className={p}>
        Verify wall anchors, mark level lines, confirm recess depth, and keep the
        order confirmation matching your tape readings.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <p className={p}>
        See{' '}
        <Link href="/tools/curtain-size-calculator" className="text-primary underline">
          Curtain Size Calculator
        </Link>
        ,{' '}
        <Link href="/tools/curtain-panel-calculator" className="text-primary underline">
          Curtain Panel Calculator
        </Link>
        ,{' '}
        <Link href="/tools/fabric-calculator" className="text-primary underline">
          Fabric Calculator
        </Link>
        , and{' '}
        <Link href="/tools/bathroom-mirror-size-calculator" className="text-primary underline">
          Bathroom Mirror Size Calculator
        </Link>
        . The tool page also surfaces live related catalog matches when
        available.
      </p>

      <h2 id="blind-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BLIND_SIZE_FAQS]} />
      </div>
    </article>
  );
}
