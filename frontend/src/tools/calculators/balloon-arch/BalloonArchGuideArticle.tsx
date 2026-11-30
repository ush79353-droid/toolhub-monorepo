import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BALLOON_ARCH_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function BalloonArchGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Balloon Arch Calculator – Balloon Quantity & Cost Estimator
      </h2>
      <p className={p}>
        Estimate arch length from height and width, plan regular or clustered
        balloon counts, add spares, and price balloons or packs. Results are
        geometric planning estimates—not a guarantee of any decorator’s method.
      </p>

      <h2 id="what" className={h2}>
        What Is a Balloon Arch Calculator?
      </h2>
      <p className={p}>
        A tool that converts arch dimensions and inflated balloon diameter into
        estimated balloon quantities, optional color splits, and material costs.
      </p>

      <h2 id="need" className={h2}>
        Do You Need a Balloon Arch?
      </h2>
      <p className={p}>
        Arches frame entrances, photo backdrops, and stages. If you only need a
        short garland, a full arch length model may overstate quantity.
      </p>

      <h2 id="how-make" className={h2}>
        How to Make a Balloon Arch
      </h2>
      <p className={p}>
        Choose size and colors, inflate consistently, build a line or clusters,
        attach to a frame or fishing line, and secure bases. Always keep balloons
        away from children who might choke on fragments.
      </p>

      <h2 id="types" className={h2}>
        Types of Balloon Arches
      </h2>
      <p className={p}>
        Classic freestanding arches, organic asymmetrical arches, and table
        toppers all share a centerline length idea, but density differs.
      </p>

      <h2 id="regular-vs" className={h2}>
        Regular vs. Clustered Balloon Arches
      </h2>
      <p className={p}>
        Regular mode spaces balloons along the centerline with S = k×D.
        Clustered mode spaces clusters, then multiplies by balloons per cluster.
      </p>

      <h2 id="measure-h" className={h2}>
        How to Measure Balloon Arch Height
      </h2>
      <p className={p}>
        Measure from the floor or table to the top of the finished curve. For a
        semicircle model, height should be about half the width.
      </p>

      <h2 id="measure-w" className={h2}>
        How to Measure Balloon Arch Width
      </h2>
      <p className={p}>
        Measure the clear span between outer edges of the arch footprint.
      </p>

      <h2 id="length" className={h2}>
        How to Calculate Balloon Arch Length
      </h2>
      <p className={p}>
        Half-ellipse: a=W/2, b=H, L = C/2 with Ramanujan’s C. Semicircle: L =
        πW/2. Measured: enter the taped centerline for irregular shapes.
      </p>

      <h2 id="how-many" className={h2}>
        How Many Balloons Are Needed for an Arch?
      </h2>
      <p className={p}>
        N_regular = ⌈L / (kD)⌉. Clustered: clusters = ⌈L / S_cluster⌉, balloons =
        clusters × B. Add extras for breakage.
      </p>

      <h2 id="choose-d" className={h2}>
        Choosing Balloon Diameter
      </h2>
      <p className={p}>
        Use the inflated diameter you will actually blow to. Nominal bag sizes
        often differ from finished size.
      </p>

      <h2 id="sizes" className={h2}>
        Understanding Balloon Sizes
      </h2>
      <p className={p}>
        Presets include common 5–18 inch references. Smaller balloons increase
        count for the same length; larger balloons reduce count but need more
        air each.
      </p>

      <h2 id="spacing" className={h2}>
        How Balloon Spacing Affects Quantity
      </h2>
      <p className={p}>
        A packing factor below 1 overlaps balloons visually; above 1 leaves
        gaps. Document your k so estimates stay reproducible.
      </p>

      <h2 id="clusters-calc" className={h2}>
        How to Calculate Balloon Clusters
      </h2>
      <p className={p}>
        Cluster spacing is modeled as a factor × diameter, not inferred from
        balloon count alone.
      </p>

      <h2 id="per-cluster" className={h2}>
        How Many Balloons per Cluster?
      </h2>
      <p className={p}>
        Typical decorative clusters use 3–6 balloons. Four is a common default
        for balanced “flower” clusters.
      </p>

      <h2 id="four-cluster" className={h2}>
        How to Make a Four-Balloon Cluster
      </h2>
      <p className={p}>
        Inflate four balloons similarly, pair them, twist pairs together at the
        necks into a quad, then attach quads along the frame with color rhythm.
      </p>

      <h2 id="extras" className={h2}>
        How to Calculate Extra Balloons
      </h2>
      <p className={p}>
        Extras = ⌈base × P/100⌉. Total recommended = base + extras. Ten percent
        is a common starting allowance.
      </p>

      <h2 id="cost" className={h2}>
        Balloon Arch Cost Estimation
      </h2>
      <p className={p}>
        Individual mode: recommended × unit price. Pack mode: packs × pack
        price. Materials add on top for a project total.
      </p>

      <h2 id="packs" className={h2}>
        How to Calculate Balloon Pack Requirements
      </h2>
      <p className={p}>
        Packs = ⌈recommended / balloons per pack⌉. Leftover balloons equal
        purchased minus recommended.
      </p>

      <h2 id="colors" className={h2}>
        Choosing Balloon Colors
      </h2>
      <p className={p}>
        Pick theme colors and assign percentages that sum to 100%. Allocation
        uses largest-remainder so integer counts match the recommended total.
      </p>

      <h2 id="combos" className={h2}>
        Balloon Color Combinations
      </h2>
      <p className={p}>
        Two-tone arches alternate clusters; three- and four-color arches often
        follow a repeating sequence. Proportions control purchase splits.
      </p>

      <h2 id="materials" className={h2}>
        Balloon Arch Materials Checklist
      </h2>
      <p className={p}>
        Frame, decorating strip or line, glue dots, ribbon, hooks, weights,
        pump, and optional labor/transport. Track them in the optional materials
        section.
      </p>

      <h2 id="frames" className={h2}>
        Balloon Arch Frames and Supports
      </h2>
      <p className={p}>
        PVC, metal, or balloon stands keep arches upright. Reusable frames
        reduce long-term cost; secure outdoor frames against wind.
      </p>

      <h2 id="indoor-out" className={h2}>
        Indoor vs. Outdoor Balloon Arches
      </h2>
      <p className={p}>
        Indoor arches last longer and need less anchoring. Outdoor arches face
        sun, heat, and wind—prefer sturdy frames and realistic spares.
      </p>

      <h2 id="time" className={h2}>
        How Long Does It Take to Assemble a Balloon Arch?
      </h2>
      <p className={p}>
        Build time depends on size, cluster density, and helpers. Plan inflation
        and assembly separately from this quantity estimate.
      </p>

      <h2 id="stable" className={h2}>
        How to Keep a Balloon Arch Stable
      </h2>
      <p className={p}>
        Weight bases, use rated anchors, avoid overloading adhesive, and keep
        helium-free framed arches from tipping.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Balloon Arch Mistakes
      </h2>
      <p className={p}>
        Using bag size instead of inflated diameter, ignoring extras, mixing pack
        and unit pricing, and assuming any height/width is a semicircle.
      </p>

      <h2 id="diy-pro" className={h2}>
        DIY vs. Professional Balloon Arch
      </h2>
      <p className={p}>
        DIY saves labor cost but needs time and practice. Professionals add
        design and install fees beyond balloon materials.
      </p>

      <h2 id="safety" className={h2}>
        Balloon Arch Safety and Environmental Considerations
      </h2>
      <p className={p}>
        Never leave broken latex where children or pets can swallow it. Do not
        release balloons outdoors. Dispose of latex and Mylar according to local
        guidance; prefer reusable frames.
      </p>

      <h2 id="example" className={h2}>
        Example Balloon Arch Calculation
      </h2>
      <p className={p}>
        Width 4 m, height 2 m, semicircle → L ≈ 6.2832 m. Diameter 0.20 m,
        packing factor 1 → base ⌈6.2832/0.20⌉ = 32. Ten percent extras → 4.
        Total 36 × 25 PKR = 900 PKR.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link href="/tools/wedding-budget-calculator" className="text-primary">
            Wedding Budget Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/back-to-school-calculator" className="text-primary">
            Back to School Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/discount-calculator" className="text-primary">
            Discount Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/circle-skirt-calculator" className="text-primary">
            Circle Skirt Calculator
          </Link>
        </li>
      </ul>

      <h2 id="ba-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...BALLOON_ARCH_FAQS]} />
      </div>
    </article>
  );
}
