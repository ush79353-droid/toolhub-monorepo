import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ROLL_LENGTH_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function RollLengthGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Roll Length Calculator?
      </h2>
      <p className={p}>
        Estimate how much material is wound on a cylindrical core from outer
        diameter, core diameter, and thickness—or solve any one of those four
        variables when the other three are known.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the Roll Length Calculator Work?
      </h2>
      <p className={p}>
        It equates the annular cross-section π(D² − d²)/4 with the strip area
        L×T, then rearranges for the unknown you select.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate the Length of Material on a Roll
      </h2>
      <p className={p}>
        Convert D, d, and T to the same unit system, then compute L = π(D² −
        d²)/(4T).
      </p>

      <h2 id="outer" className={h2}>
        What Is the Outer Diameter of a Roll?
      </h2>
      <p className={p}>
        The full measured diameter across the wound roll, including material and
        core.
      </p>

      <h2 id="inner" className={h2}>
        What Is the Inner Roll Diameter?
      </h2>
      <p className={p}>
        The diameter of the empty center or core cylinder—often called the core
        diameter.
      </p>

      <h2 id="core" className={h2}>
        What Is the Core Diameter?
      </h2>
      <p className={p}>
        Synonymous with inner diameter d in this model: the starting radius for
        winding.
      </p>

      <h2 id="thickness" className={h2}>
        How Does Material Thickness Affect Roll Length?
      </h2>
      <p className={p}>
        Length scales as 1/T. Halving thickness roughly doubles length for the
        same diameters (ideal winding).
      </p>

      <h2 id="formula" className={h2}>
        Roll Length Formula Explained
      </h2>
      <p className={p}>
        From A = π(D² − d²)/4 = L×T comes L = π(D² − d²)/(4T). Assumptions:
        uniform T, tight layers, negligible gaps/compression, circular geometry.
      </p>

      <h2 id="from-length" className={h2}>
        How to Calculate Roll Diameter from Material Length
      </h2>
      <p className={p}>
        D = √(d² + 4LT/π) when core, thickness, and length are known.
      </p>

      <h2 id="calc-t" className={h2}>
        How to Calculate Material Thickness
      </h2>
      <p className={p}>
        T = π(D² − d²)/(4L) for positive length and D ≥ d.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure a Material Roll
      </h2>
      <p className={p}>
        Use a caliper or tape across the outer face for D, across the core for d,
        and a thickness gauge on the web/sheet for T. Avoid crushed edges.
      </p>

      <h2 id="turns" className={h2}>
        How to Calculate Approximate Roll Turns
      </h2>
      <p className={p}>
        N ≈ (D − d)/(2T). Displayed as an approximation—SVG diagrams never draw
        every turn.
      </p>

      <h2 id="vs" className={h2}>
        Roll Length vs Roll Diameter
      </h2>
      <p className={p}>
        Diameter constrains annular area; length fills that area at thickness T.
        Growing D at fixed d and T increases L nonlinearly with D².
      </p>

      <h2 id="why-t" className={h2}>
        Why Material Thickness Matters
      </h2>
      <p className={p}>
        Small thickness errors propagate strongly into length. Always use the
        actual product caliper, not a generic preset.
      </p>

      <h2 id="paper" className={h2}>
        Calculating Paper Roll Length
      </h2>
      <p className={p}>
        Apply the same formula with paper caliper. Soft papers may compress on
        the roll, shortening real length versus the ideal estimate.
      </p>

      <h2 id="plastic" className={h2}>
        Calculating Plastic Film Roll Length
      </h2>
      <p className={p}>
        Films often list thickness in µm or mil—convert carefully (1 mil =
        0.0254 mm).
      </p>

      <h2 id="fabric" className={h2}>
        Calculating Fabric Roll Length
      </h2>
      <p className={p}>
        Fabric loft and winding tension can leave air gaps; treat results as
        estimates.
      </p>

      <h2 id="packaging" className={h2}>
        Calculating Packaging Film Roll Length
      </h2>
      <p className={p}>
        Useful for stretch wrap and packaging webs when outer/core diameters and
        film gauge are known.
      </p>

      <h2 id="wallpaper" className={h2}>
        Calculating Wallpaper Roll Length
      </h2>
      <p className={p}>
        Wallpaper “rolls” are often sold by stated length; this tool helps when
        you only have measured diameters and thickness.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Roll Length Calculator
      </h2>
      <p className={p}>
        Choose which variable to solve, enter the other three with units, review
        the diagram and formula steps, then copy or share the summary.
      </p>

      <h2 id="examples" className={h2}>
        Practical Calculation Examples
      </h2>
      <p className={p}>
        D = 20 cm, d = 5 cm, T = 0.2 mm → L ≈ 147.262 m. Solving for thickness with
        L = 100 m on the same diameters gives T ≈ 0.2945 mm.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Roll Measurement Mistakes
      </h2>
      <p className={p}>
        Mixing units, measuring radius instead of diameter, using packaging
        claims instead of measured thickness, or setting d &gt; D.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of the Mathematical Model
      </h2>
      <p className={p}>
        Ignores air gaps, soft compression, oval cores, spiral pitch, and
        edge-taper. Optional mass needs your density; none is assumed.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-accent sm:text-base">
        <li>
          <Link
            href="/tools/dilution-ratio-calculator"
            className="font-medium underline-offset-2 hover:underline"
          >
            Dilution Ratio Calculator
          </Link>
        </li>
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
      </ul>

      <h2 id="rl-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ROLL_LENGTH_FAQS]} />
      </div>
    </article>
  );
}
