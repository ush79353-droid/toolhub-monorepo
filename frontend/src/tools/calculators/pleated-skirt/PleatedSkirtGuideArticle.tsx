import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PLEATED_SKIRT_FAQS } from './content';

const h2 =
  'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p =
  'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function PleatedSkirtGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2 id="introduction" className="text-xl font-bold tracking-tight text-accent sm:text-2xl">
        Pleated Skirt Calculator – Calculate Pleats &amp; Fabric Requirements
      </h2>
      <p className={p}>
        Plan knife or box pleats with transparent geometry: pleat count, adjusted
        visible width, flat fabric width (W + 2ND), cutting length, and waistband
        dimensions. Seam allowance Sa is per edge.
      </p>

      <h2 id="what" className={h2}>What Is a Pleated Skirt Calculator?</h2>
      <p className={p}>
        A sewing planner that turns waist, length, pleat width, and allowances into
        cutting measurements for a rectangular pleated skirt.
      </p>

      <h2 id="how" className={h2}>How Does a Pleated Skirt Calculator Work?</h2>
      <p className={p}>
        It rounds N = W/P, sets P′ = W/N, applies fold depth D (default P′), then
        computes fabric width W + 2ND and length Ls + hem + Sa.
      </p>

      <h2 id="use" className={h2}>How to Use the Pleated Skirt Calculator</h2>
      <p className={p}>
        Enter waist and skirt length, choose knife or box, set pleat width and
        waistband thickness, then read cutting summary and optional panel estimate.
      </p>

      <h2 id="what-skirt" className={h2}>What Is a Pleated Skirt?</h2>
      <p className={p}>
        A skirt whose fullness comes from structured folds at the waist rather than
        only from flare or gathers.
      </p>

      <h2 id="types" className={h2}>Types of Pleated Skirts</h2>
      <p className={p}>
        Knife, box, inverted box, and accordion styles are common; this tool focuses
        on knife and box with equal spacing.
      </p>

      <h2 id="knife" className={h2}>What Are Knife Pleats?</h2>
      <p className={p}>
        Repeating folds that all face the same direction around the waist.
      </p>

      <h2 id="box" className={h2}>What Are Box Pleats?</h2>
      <p className={p}>
        Symmetrical pleats whose folds meet at a center line, creating a flat box face.
      </p>

      <h2 id="vs" className={h2}>Knife Pleats vs. Box Pleats</h2>
      <p className={p}>
        Direction and look differ; fabric take-up can match when fold depth and
        count are the same — this Omega model uses U = 2D for both.
      </p>

      <h2 id="measure-waist" className={h2}>How to Measure Your Waist for a Pleated Skirt</h2>
      <p className={p}>
        Measure at the finished band position with a soft tape, snug but not
        compressing.
      </p>

      <h2 id="measure-length" className={h2}>How to Measure Skirt Length</h2>
      <p className={p}>
        From the waistband line straight down to the desired hem.
      </p>

      <h2 id="pleat-width" className={h2}>How to Determine Pleat Width</h2>
      <p className={p}>
        Pick a visible face width that divides the waist into a comfortable number
        of pleats; the tool adjusts after rounding.
      </p>

      <h2 id="count" className={h2}>How to Calculate the Number of Pleats</h2>
      <p className={p}>
        N = round(W/P). Example: 72 cm ÷ 6 cm → 12 pleats.
      </p>

      <h2 id="fabric-pleats" className={h2}>How Much Fabric Is Needed for Pleats?</h2>
      <p className={p}>
        Each full-depth pleat often uses about three times its visible width; more
        generally W + 2ND.
      </p>

      <h2 id="fabric-skirt" className={h2}>How to Calculate Fabric for a Pleated Skirt</h2>
      <p className={p}>
        Combine pleated flat width (plus side seams) with cutting length for a
        rectangle, then add a separate waistband piece.
      </p>

      <h2 id="width-formula" className={h2}>Pleated Skirt Fabric Width Formula</h2>
      <p className={p}>
        Flat = W + 2ND; cutting width = Flat + 2Sa (one joining seam).
      </p>

      <h2 id="length-formula" className={h2}>Pleated Skirt Fabric Length Formula</h2>
      <p className={p}>
        Lf = Ls + hem allowance + top seam allowance Sa.
      </p>

      <h2 id="seams" className={h2}>How to Include Seam Allowances</h2>
      <p className={p}>
        Sa is per edge. Do not add Sa into P or W; apply it only on cutting edges.
      </p>

      <h2 id="hem" className={h2}>How to Calculate Hem Allowance</h2>
      <p className={p}>
        Choose hem depth for your finish (turned, faced, or blind); add it once to
        cutting length.
      </p>

      <h2 id="wb-measure" className={h2}>How to Measure a Waistband</h2>
      <p className={p}>
        Finished thickness B is the vertical height; length follows the waist plus
        closure needs.
      </p>

      <h2 id="wb-length" className={h2}>How to Calculate Waistband Fabric Length</h2>
      <p className={p}>
        Lw = W + overlap + 2Sa.
      </p>

      <h2 id="wb-width" className={h2}>How to Calculate Waistband Fabric Width</h2>
      <p className={p}>
        Folded: Bw = 2B + 2Sa. Single-layer: B + 2Sa. Example: B = 4, Sa = 1 → 10 cm.
      </p>

      <h2 id="make-knife" className={h2}>How to Make a Knife-Pleated Skirt</h2>
      <p className={p}>
        Cut rectangle, mark equal intervals, fold all one way, baste at waist, join
        side, attach waistband.
      </p>

      <h2 id="make-box" className={h2}>How to Make a Box-Pleated Skirt</h2>
      <p className={p}>
        Mark center and fold lines for each box, bring sides to center, baste, then
        finish like a knife-pleated skirt.
      </p>

      <h2 id="even" className={h2}>How to Fold Pleats Evenly</h2>
      <p className={p}>
        Use a cardboard gauge or marked ruler so every P′ and D stays consistent.
      </p>

      <h2 id="mark" className={h2}>How to Mark Pleats on Fabric</h2>
      <p className={p}>
        Transfer notches or chalk lines on the waist edge; extend fold lines down as
        needed for pressing.
      </p>

      <h2 id="press" className={h2}>How to Pin and Press Pleats</h2>
      <p className={p}>
        Pin from waist downward, baste, then press with fiber-safe heat; avoid
        stretching the waist edge.
      </p>

      <h2 id="sew" className={h2}>How to Sew Pleats Accurately</h2>
      <p className={p}>
        Stay-stitch or baste across the waist, sew the vertical join, then attach
        the band without shifting folds.
      </p>

      <h2 id="attach-wb" className={h2}>How to Attach a Waistband</h2>
      <p className={p}>
        Match waist notches, sew with Sa, understitch or topstitch as preferred, then
        close the overlap.
      </p>

      <h2 id="choose" className={h2}>How to Choose Fabric for Pleated Skirts</h2>
      <p className={p}>
        Prefer fabrics that hold a crease and are not too bulky in the fold stack.
      </p>

      <h2 id="best-knife" className={h2}>Best Fabrics for Knife Pleats</h2>
      <p className={p}>
        Wool suiting, cotton twill, and poly blends that press sharply.
      </p>

      <h2 id="best-box" className={h2}>Best Fabrics for Box Pleats</h2>
      <p className={p}>
        Similar to knife; slightly firmer weaves help box faces stay crisp.
      </p>

      <h2 id="yardage" className={h2}>How to Estimate Fabric Yardage</h2>
      <p className={p}>
        Convert cutting length (× panels) to purchase units; add a little for
        pattern matching or nap.
      </p>

      <h2 id="panels" className={h2}>How to Calculate Fabric for Multiple Panels</h2>
      <p className={p}>
        Panels ≈ ceil(cutting width / usable bolt width), then add join allowances —
        this tool’s panel mode is a simplified estimate.
      </p>

      <h2 id="mistakes-measure" className={h2}>How to Avoid Fabric Measurement Mistakes</h2>
      <p className={p}>
        Keep finished vs cutting dimensions separate; convert units once; do not
        bake Sa into pleat width.
      </p>

      <h2 id="mistakes-sew" className={h2}>Common Pleated Skirt Sewing Mistakes</h2>
      <p className={p}>
        Uneven marking, skipping basting, stretching the waist while pressing, and
        forgetting closure overlap.
      </p>

      <h2 id="tips" className={h2}>Tips for Making Even Pleats</h2>
      <p className={p}>
        Work on a flat surface, press from waist to hem, and check total width
        against W before sewing the band.
      </p>

      <h2 id="customize" className={h2}>How to Customize a Pleated Skirt</h2>
      <p className={p}>
        Change length, P, D, hem style, or waistband height; pockets and linings need
        extra planning beyond this calculator.
      </p>

      <h2 id="example" className={h2}>Pleated Skirt Measurement Example</h2>
      <p className={p}>
        Waist 72 cm, P 6 cm → 12 pleats; full-depth flat width 216 cm; with Sa 1 cm
        cutting width 218 cm; length 60 + hem 4 + Sa 1 = 65 cm; folded WB B 4 → width
        10 cm; WB length 72 + 2 + 2 = 76 cm.
      </p>

      <h2 id="assumptions" className={h2}>Understanding the Calculator&apos;s Assumptions</h2>
      <p className={p}>
        Equal pleats, rectangular layout, one vertical skirt join, knife/box share
        U = 2D, no ease or stretch fabric modeling.
      </p>

      <h2 id="checklist" className={h2}>Pleated Skirt Fabric Cutting Checklist</h2>
      <p className={p}>
        Confirm W, Ls, N, P′, D, flat width, +2Sa, Lf, waistband L×W, grain, and
        whether panels fit your bolt.
      </p>

      <h2 id="related" className={h2}>Related Calculators</h2>
      <p className={p}>
        Try the{' '}
        <Link href="/tools/circle-skirt-calculator">Circle Skirt Calculator</Link> or{' '}
        <Link href="/tools/fabric-calculator">Fabric Calculator</Link>. Related cards
        on this page come from the live catalog.
      </p>

      <h2 id="pleated-skirt-faq" className={h2}>Frequently Asked Questions</h2>
      <div className="not-prose mt-4">
        <FAQAccordion faqs={[...PLEATED_SKIRT_FAQS]} />
      </div>
    </article>
  );
}
