import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { QUILT_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function QuiltGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2 id="introduction" className="text-xl font-bold tracking-tight text-accent sm:text-2xl">
        Quilt Calculator – Calculate Backing, Batting &amp; Fabric Yardage
      </h2>
      <p className={p}>
        Estimate backing or batting using quilt top size, per-side overhang, usable
        bolt width, and directional vs non-directional layout — including panel
        joins with seam loss.
      </p>

      <h2 id="what" className={h2}>What Is a Quilt Calculator?</h2>
      <p className={p}>
        A planning tool that turns finished top dimensions into layer size and
        purchased fabric length for backing or batting.
      </p>

      <h2 id="how" className={h2}>How Does the Quilt Calculator Work?</h2>
      <p className={p}>
        It computes Wr=Wq+2O and Lr=Lq+2O, then finds panel count from bolt width
        (and seam loss for backing), optionally comparing rotated layouts.
      </p>

      <h2 id="use" className={h2}>How to Use the Quilt Calculator</h2>
      <p className={p}>
        Choose backing or batting, enter width/length (or a preset), set bolt width,
        orientation, and overhang, then read yardage and panel count.
      </p>

      <h2 id="backing" className={h2}>What Is Quilt Backing?</h2>
      <p className={p}>
        The outer fabric behind the quilt sandwich, often pieced from bolt-width
        panels when the top is wider than one usable width.
      </p>

      <h2 id="batting" className={h2}>What Is Quilt Batting?</h2>
      <p className={p}>
        The middle filler layer. Rolls have usable widths; piecing methods differ
        from woven fabric seams.
      </p>

      <h2 id="vs" className={h2}>Quilt Backing vs. Quilt Batting</h2>
      <p className={p}>
        Both need Wr×Lr coverage; backing joins use T=2S here, while batting strips
        are abutting estimates with a material warning.
      </p>

      <h2 id="measure" className={h2}>How to Measure a Quilt Top</h2>
      <p className={p}>
        Measure finished width and length through the center after borders are
        attached.
      </p>

      <h2 id="width" className={h2}>How to Calculate Quilt Width</h2>
      <p className={p}>Use the finished top width Wq as entered — not including overhang.</p>

      <h2 id="length" className={h2}>How to Calculate Quilt Length</h2>
      <p className={p}>Use finished top length Lq the same way.</p>

      <h2 id="how-much-back" className={h2}>How Much Quilt Backing Fabric Do I Need?</h2>
      <p className={p}>
        Buy about N × cutting length after sizing Wr×Lr and computing panels from
        bolt width.
      </p>

      <h2 id="how-much-bat" className={h2}>How Much Batting Do I Need?</h2>
      <p className={p}>
        Same Wr×Lr target; purchase length follows strip count across the roll width.
      </p>

      <h2 id="back-dims" className={h2}>How to Calculate Quilt Backing Dimensions</h2>
      <p className={p}>Wr = Wq + 2O and Lr = Lq + 2O.</p>

      <h2 id="overhang-why" className={h2}>Why Additional Overhang Matters</h2>
      <p className={p}>
        Extra on each side gives room for basting, quilting, and trimming without
        eating into the top.
      </p>

      <h2 id="overhang-how" className={h2}>How Much Overhang Should I Add?</h2>
      <p className={p}>
        Often several inches per side; longarm shops may require more — enter their
        per-side figure.
      </p>

      <h2 id="bolt" className={h2}>How to Measure Fabric Bolt Width</h2>
      <p className={p}>
        Measure usable width between selvages after any shrinkage; do not assume the
        bolt label equals usable width.
      </p>

      <h2 id="widths" className={h2}>Standard Quilting Fabric Widths</h2>
      <p className={p}>
        Common presets include 36–60 in cotton and 90–108 in wide-back — conventions
        vary by mill.
      </p>

      <h2 id="orient" className={h2}>Directional vs. Non-Directional Fabric</h2>
      <p className={p}>
        Directional keeps print/nap along one axis; non-directional may rotate for
        efficiency.
      </p>

      <h2 id="orient-yard" className={h2}>How Fabric Orientation Affects Yardage</h2>
      <p className={p}>
        Rotating can swap which dimension spans the bolt, changing panel count and
        total length.
      </p>

      <h2 id="yard-back" className={h2}>How to Calculate Quilt Backing Yardage</h2>
      <p className={p}>
        Total cm / 91.44 = yards. Optional rounding steps up to store increments.
      </p>

      <h2 id="yard-bat" className={h2}>How to Calculate Quilt Batting Requirements</h2>
      <p className={p}>
        Size Wr×Lr, then strips = ceil(span / roll width) with T=0 in this model.
      </p>

      <h2 id="panels" className={h2}>How to Calculate Fabric Panels</h2>
      <p className={p}>
        N = max(1, ceil((span − T)/(B − T))) when B &gt; T.
      </p>

      <h2 id="join" className={h2}>How to Join Quilt Backing Panels</h2>
      <p className={p}>
        Align panels, sew with allowance S per edge, press seams; assembled width =
        NB − (N−1)T with T=2S.
      </p>

      <h2 id="seams" className={h2}>How to Include Seam Allowances</h2>
      <p className={p}>
        Enter panel seam allowance under Advanced. It affects backing joins only, not
        overhang.
      </p>

      <h2 id="area" className={h2}>How to Calculate Fabric Area</h2>
      <p className={p}>A = Wr × Lr for the layer rectangle.</p>

      <h2 id="yards" className={h2}>How to Convert Fabric Length to Yards</h2>
      <p className={p}>1 yard = 36 in = 0.9144 m.</p>

      <h2 id="wideback" className={h2}>How to Choose Wide-Back Fabric</h2>
      <p className={p}>
        Pick a usable width ≥ Wr (or Lr if rotated) to avoid joins when possible.
      </p>

      <h2 id="baby" className={h2}>How to Calculate Fabric for a Baby Quilt</h2>
      <p className={p}>Preset ~36×52 in — adjust overhang for your finish.</p>

      <h2 id="throw" className={h2}>How to Calculate Fabric for a Throw Quilt</h2>
      <p className={p}>Preset ~60×70 in plus your overhang and bolt.</p>

      <h2 id="twin" className={h2}>How to Calculate Fabric for a Twin Quilt</h2>
      <p className={p}>Preset ~70×90 in; verify against your mattress and drop.</p>

      <h2 id="queen" className={h2}>How to Calculate Fabric for a Queen Quilt</h2>
      <p className={p}>Preset ~90×100 in — size charts vary by brand.</p>

      <h2 id="king" className={h2}>How to Calculate Fabric for a King Quilt</h2>
      <p className={p}>Preset ~110×110 in; wide-back often helps.</p>

      <h2 id="waste" className={h2}>How to Reduce Quilt Fabric Waste</h2>
      <p className={p}>
        Prefer fewer panels, compare orientations, and buy rounded lengths that match
        shop cuts.
      </p>

      <h2 id="cut" className={h2}>How to Cut Quilt Backing Fabric</h2>
      <p className={p}>
        Cut N panels of cutting length, sew joins, then trim to Wr×Lr if needed.
      </p>

      <h2 id="prep-bat" className={h2}>How to Prepare Quilt Batting</h2>
      <p className={p}>
        Unroll, relax wrinkles, cut to Wr×Lr, and piece only with methods suited to
        the fiber.
      </p>

      <h2 id="mistakes" className={h2}>Common Quilt Measurement Mistakes</h2>
      <p className={p}>
        Using labeled bolt width as usable, forgetting overhang is per side, and
        ignoring seam take-up when joining.
      </p>

      <h2 id="layout" className={h2}>How to Plan a Quilt Fabric Layout</h2>
      <p className={p}>
        Sketch which dimension runs along the bolt, mark joins, and check grain or
        print direction.
      </p>

      <h2 id="ex-back" className={h2}>Quilt Backing Calculation Example</h2>
      <p className={p}>
        150×200 cm top, O=10 → 170×220 cm layer. Bolt 275 cm → 1 panel, buy 220 cm.
        Bolt 110 cm, S=1 → T=2, N=3 for a 220 cm span → buy 3× length along the cut.
      </p>

      <h2 id="ex-bat" className={h2}>Quilt Batting Calculation Example</h2>
      <p className={p}>
        Same 170×220 cm layer on a 110 cm roll → two abutting strips (T=0), total
        length ≈ 2 × 220 cm for directional layout.
      </p>

      <h2 id="checklist" className={h2}>Quilt Fabric Measurement Checklist</h2>
      <p className={p}>
        Top W×L, overhang/side, usable bolt, orientation, seam S (backing), panels N,
        purchase length and rounding.
      </p>

      <h2 id="estimates" className={h2}>Understanding Quilt Fabric Estimates</h2>
      <p className={p}>
        Results are cutting guides — pattern matching, shrinkage, and shop rounding
        can raise real purchases.
      </p>

      <h2 id="related" className={h2}>Related Calculators</h2>
      <p className={p}>
        See the{' '}
        <Link href="/tools/hexagon-quilt-calculator">Hexagon Quilt Calculator</Link>,{' '}
        <Link href="/tools/half-square-triangle-calculator">
          Half Square Triangle Calculator
        </Link>
        , or <Link href="/tools/fabric-calculator">Fabric Calculator</Link>. Related
        cards load from the live catalog.
      </p>

      <h2 id="quilt-faq" className={h2}>Frequently Asked Questions</h2>
      <div className="not-prose mt-4">
        <FAQAccordion faqs={[...QUILT_FAQS]} />
      </div>
    </article>
  );
}
