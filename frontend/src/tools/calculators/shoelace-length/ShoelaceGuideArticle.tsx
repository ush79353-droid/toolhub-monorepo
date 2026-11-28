import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SHOELACE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function ShoelaceGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Shoelace Length Calculator – Find the Right Shoelace Length
      </h2>
      <p className={p}>
        Estimate lace length from eyelet pairs, horizontal and vertical spacing,
        lacing pattern, and a combined free-end allowance — then round up to a
        common retail length.
      </p>

      <h2 id="what" className={h2}>
        What Is a Shoelace Length Calculator?
      </h2>
      <p className={p}>
        A tool that models the lace path across two eyelet columns and adds
        allowance for tying, so you can buy replacement laces without guesswork.
      </p>

      <h2 id="how-work" className={h2}>
        How Does a Shoelace Length Calculator Work?
      </h2>
      <p className={p}>
        It builds pattern-specific segments (horizontal, vertical, diagonal),
        sums their lengths in millimeters, adds free-end allowance F, and
        recommends the smallest standard lace that meets or exceeds the total.
      </p>

      <h2 id="how-long" className={h2}>
        How Long Should Shoelaces Be?
      </h2>
      <p className={p}>
        Long enough to lace every pair you use and leave comfortable ends for a
        bow. Too short fails at the top; too long snags. Prefer the next standard
        size above your estimate.
      </p>

      <h2 id="measure" className={h2}>
        How to Measure Shoelace Length
      </h2>
      <p className={p}>
        Tip-to-tip on an existing lace, or measure H (column spacing), V (row
        spacing), count pairs, and calculate.
      </p>

      <h2 id="pairs" className={h2}>
        What Are Eyelet Pairs?
      </h2>
      <p className={p}>
        One left and one right eyelet in the same row. Six pairs means twelve
        holes total.
      </p>

      <h2 id="pairs-affect" className={h2}>
        How Eyelet Pairs Affect Shoelace Length
      </h2>
      <p className={p}>
        Each added pair adds more crossings or bars. Criss-cross grows with
        2√(H²+V²) per step; bar/ladder grow with extra H and V segments.
      </p>

      <h2 id="spacing" className={h2}>
        Horizontal and Vertical Eyelet Spacing
      </h2>
      <p className={p}>
        H is center-to-center between columns; V is center-to-center between
        consecutive rows. Measure on the shoe you will lace.
      </p>

      <h2 id="formula" className={h2}>
        Shoelace Length Formula
      </h2>
      <p className={p}>
        L_total = L_path + F. Path formulas differ by pattern (see sections
        below). Diagonal distance D = √(H² + V²).
      </p>

      <h2 id="calculate" className={h2}>
        How to Calculate Shoelace Length
      </h2>
      <p className={p}>
        Example: N=6, H=5 cm, V=2 cm, criss-cross, F=30 cm → L_path ≈ 58.85 cm,
        L_total ≈ 88.85 cm → recommend 90 cm.
      </p>

      <h2 id="criss" className={h2}>
        Basic Criss-Cross Lacing
      </h2>
      <p className={p}>
        Bottom bar plus crossed diagonals: L_path = H + 2(N−1)√(H²+V²). This is
        an idealized external-path model.
      </p>

      <h2 id="bar" className={h2}>
        Straight Bar Lacing
      </h2>
      <p className={p}>
        N horizontals and (N−1) alternating hidden verticals: L_path = N·H +
        (N−1)·V.
      </p>

      <h2 id="ladder" className={h2}>
        Ladder Lacing
      </h2>
      <p className={p}>
        N horizontals plus verticals on both columns: L_path = N·H + 2(N−1)·V.
      </p>

      <h2 id="over" className={h2}>
        Over-Under Lacing
      </h2>
      <p className={p}>
        Uses the same projected path length as criss-cross here; over/under
        threading through eyelets is not given a separate wrap allowance unless
        you add Advanced eyelet allowance.
      </p>

      <h2 id="pattern-affect" className={h2}>
        How Lacing Patterns Affect Shoelace Length
      </h2>
      <p className={p}>
        Diagonals cost √(H²+V²); dense horizontal/vertical grids (ladder) cost
        more fabric when V is large.
      </p>

      <h2 id="without-remove" className={h2}>
        How to Measure Shoelaces Without Removing Them
      </h2>
      <p className={p}>
        Count pairs, measure H and V with a ruler, pick the pattern you use, and
        estimate — then buy ≥ the recommended standard length.
      </p>

      <h2 id="replacement" className={h2}>
        How to Measure Replacement Shoelaces
      </h2>
      <p className={p}>
        Prefer tip-to-tip of a lace that already fits, or use this geometric
        estimate when the old lace is lost.
      </p>

      <h2 id="sneakers" className={h2}>
        Shoelace Length for Sneakers
      </h2>
      <p className={p}>
        Low sneakers with 5–7 pairs often land near 90–120 cm after free ends.
      </p>

      <h2 id="running" className={h2}>
        Shoelace Length for Running Shoes
      </h2>
      <p className={p}>
        Similar pair counts to sneakers; prefer secure bows and avoid excess that
        catches on the trail.
      </p>

      <h2 id="boots" className={h2}>
        Shoelace Length for Boots
      </h2>
      <p className={p}>
        More pairs and taller V push totals toward 140–200+ cm — measure before
        buying.
      </p>

      <h2 id="dress" className={h2}>
        Shoelace Length for Dress Shoes
      </h2>
      <p className={p}>
        Fewer pairs and straight-bar styles often need 60–90 cm.
      </p>

      <h2 id="hiking" className={h2}>
        Shoelace Length for Hiking Boots
      </h2>
      <p className={p}>
        Expect long laces and durable tips; ladder or locked patterns can add
        path length versus simple criss-cross.
      </p>

      <h2 id="chart" className={h2}>
        Standard Shoelace Length Chart
      </h2>
      <p className={p}>
        This calculator recommends from: 45, 60, 75, 90, 100, 110, 120, 140,
        150, 160, 180, 200, 220, 240 cm — smallest length ≥ estimate.
      </p>

      <h2 id="by-pairs" className={h2}>
        Shoelace Length by Number of Eyelet Pairs
      </h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[320px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-accent">
              <th className="py-2 pr-3 font-semibold">Eyelet pairs</th>
              <th className="py-2 pr-3 font-semibold">Indicative lace</th>
              <th className="py-2 font-semibold">Typical use</th>
            </tr>
          </thead>
          <tbody className="text-foreground/90">
            {[
              ['3', '60–75 cm', 'Low-profile / dress'],
              ['4', '75–90 cm', 'Casual shoes'],
              ['5', '90–100 cm', 'Sneakers'],
              ['6', '90–110 cm', 'Sneakers'],
              ['7', '100–120 cm', 'Athletic / mid'],
              ['8', '120–140 cm', 'High-tops'],
              ['9', '140–160 cm', 'Boots'],
              ['10', '160–200 cm', 'Tall boots'],
            ].map(([a, b, c]) => (
              <tr key={a} className="border-b border-border/60">
                <td className="py-2 pr-3 tabular-nums">{a}</td>
                <td className="py-2 pr-3">{b}</td>
                <td className="py-2">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={p}>
        Ranges are indicative only — spacing and pattern dominate the true need.
      </p>

      <h2 id="bow" className={h2}>
        How Much Extra Lace Is Needed for a Bow?
      </h2>
      <p className={p}>
        Included in free-end length F (both ends combined). Default 30 cm; raise
        it for oversized bows.
      </p>

      <h2 id="too-short" className={h2}>
        What Happens If Shoelaces Are Too Short?
      </h2>
      <p className={p}>
        Top pairs stay empty or knots fail. Step up one standard length.
      </p>

      <h2 id="too-long" className={h2}>
        What Happens If Shoelaces Are Too Long?
      </h2>
      <p className={p}>
        Loops drag and catch. Double-knot or buy a shorter standard size.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose the Right Shoelace Length
      </h2>
      <p className={p}>
        Estimate geometrically, pick the recommended standard length, then adjust
        F if you prefer longer or shorter bows.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Shoelace Measurement Mistakes
      </h2>
      <p className={p}>
        Counting single eyelets as pairs, measuring edge-to-edge instead of
        centers, forgetting free ends, or assuming every pattern uses the same
        path.
      </p>

      <h2 id="convert" className={h2}>
        Shoelace Length Conversion: Inches to Centimeters
      </h2>
      <p className={p}>
        1 in = 2.54 cm. Switch units in the calculator; math stays in millimeters
        internally.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Accurate Shoelace Measurements
      </h2>
      <p className={p}>
        Measure centers, lace the way you actually wear the shoe, keep F
        realistic, and treat results as estimates — shoes vary.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link href="/tools/ring-size-converter" className="text-accent underline">
            Ring Size Converter
          </Link>
        </li>
        <li>
          <Link href="/tools/hat-size-calculator" className="text-accent underline">
            Hat Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/glove-size-calculator" className="text-accent underline">
            Glove Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/belt-size-calculator" className="text-accent underline">
            Belt Size Calculator
          </Link>
        </li>
      </ul>

      <h2 id="shoelace-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SHOELACE_FAQS]} />
      </div>
    </article>
  );
}
