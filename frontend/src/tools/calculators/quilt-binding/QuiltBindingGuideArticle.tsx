import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { QUILT_BINDING_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function QuiltBindingGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2 id="introduction" className="text-xl font-bold tracking-tight text-accent sm:text-2xl">
        Quilt Binding Calculator – Calculate Binding Length &amp; Fabric Yardage
      </h2>
      <p className={p}>
        Estimate straight-grain or bias binding from quilt size, strip width, fabric
        width, and allowance — including strip joins and purchase rounding.
      </p>

      <h2 id="what" className={h2}>What Is a Quilt Binding Calculator?</h2>
      <p className={p}>
        A tool that turns quilt dimensions into required binding length and the
        fabric needed to cut and join strips.
      </p>

      <h2 id="how-work" className={h2}>How Does Quilt Binding Work?</h2>
      <p className={p}>
        Binding wraps the quilt edge. You cut strips, join them into a long piece,
        sew it on, and finish the corners.
      </p>

      <h2 id="what-bind" className={h2}>What Is Quilt Binding?</h2>
      <p className={p}>
        The finished edge treatment that encloses raw layers and frames the quilt.
      </p>

      <h2 id="measure" className={h2}>How to Measure a Quilt for Binding</h2>
      <p className={p}>
        Measure finished width and length after quilting and trimming.
      </p>

      <h2 id="perimeter" className={h2}>How to Calculate Quilt Perimeter</h2>
      <p className={p}>P = 2(W + L).</p>

      <h2 id="how-much" className={h2}>How Much Binding Does a Quilt Need?</h2>
      <p className={p}>Lb = P + A, where A covers joins, corners, and finishing.</p>

      <h2 id="formula" className={h2}>Quilt Binding Length Formula</h2>
      <p className={p}>Lb = 2(W + L) + A.</p>

      <h2 id="yardage" className={h2}>How to Calculate Quilt Binding Yardage</h2>
      <p className={p}>
        Straight: yards = (N × S) / 36. Bias continuous: approximate from cutting
        square side / 36.
      </p>

      <h2 id="strips" className={h2}>What Are Binding Strips?</h2>
      <p className={p}>
        Narrow fabric bands that are joined end to end to form the binding length.
      </p>

      <h2 id="width" className={h2}>How Wide Should Quilt Binding Strips Be?</h2>
      <p className={p}>
        Often 2–2.5 in cut for double-fold; narrower strips use less fabric depth.
      </p>

      <h2 id="straight" className={h2}>Straight-Grain Binding Explained</h2>
      <p className={p}>
        Cut across WOF, join with loss J per seam: N = ceil((Lb − J)/(F − J)).
      </p>

      <h2 id="bias" className={h2}>Bias Binding Explained</h2>
      <p className={p}>
        Cut on the bias for stretch. Continuous methods use a square/tube; individual
        strips use diagonal WOF cuts.
      </p>

      <h2 id="vs" className={h2}>Straight-Grain vs. Bias Binding</h2>
      <p className={p}>
        Straight is economical for rectangles; bias handles curves better but needs
        different cutting math.
      </p>

      <h2 id="cut-straight" className={h2}>How to Cut Straight Binding Strips</h2>
      <p className={p}>Mark strip width S across the fabric, cut, then join ends.</p>

      <h2 id="cut-bias" className={h2}>How to Cut Bias Binding Strips</h2>
      <p className={p}>
        Mark 45° lines or prepare a continuous-bias tube and cut a spiral of width S.
      </p>

      <h2 id="count" className={h2}>How to Calculate the Number of Binding Strips</h2>
      <p className={p}>
        For F=42, J=2.5, Lb=292: seven strips give 279 in; eight give 318.5 in → use 8.
      </p>

      <h2 id="fab-w" className={h2}>How to Calculate Fabric Width</h2>
      <p className={p}>
        Use usable WOF after selvages — presets like 42 in are starting points only.
      </p>

      <h2 id="fab-l" className={h2}>How to Calculate Fabric Length</h2>
      <p className={p}>Straight: Fl = N × S along the bolt.</p>

      <h2 id="seams" className={h2}>How to Account for Binding Seams</h2>
      <p className={p}>
        Each join reduces usable length by J; assembled = N·F − (N−1)·J.
      </p>

      <h2 id="extra" className={h2}>How Much Extra Binding Should You Add?</h2>
      <p className={p}>
        Defaults here use 12 in total allowance — change it for your corner and join
        habits.
      </p>

      <h2 id="join" className={h2}>How to Join Quilt Binding Strips</h2>
      <p className={p}>
        Diagonal joins are common; set J near the strip width for a typical miter.
      </p>

      <h2 id="continuous" className={h2}>How to Make Continuous Bias Binding</h2>
      <p className={p}>
        Form a tube from a square/rectangle offset on the bias, then cut a continuous
        strip of width S.
      </p>

      <h2 id="cont-fab" className={h2}>How to Calculate Continuous Bias Binding Fabric</h2>
      <p className={p}>
        Theoretical area Ab = Lb × S; D0 = √Ab; this tool recommends Dcut = D0 × 1.15
        as a waste-aware estimate.
      </p>

      <h2 id="chart" className={h2}>Quilt Binding Fabric Yardage Chart</h2>
      <p className={p}>
        Use presets (baby/throw/twin/queen/king) with your strip width and WOF — chart
        values vary with allowance and join loss.
      </p>

      <h2 id="baby" className={h2}>How Much Binding for a Baby Quilt?</h2>
      <p className={p}>Preset ~36×52 in; run the calculator for exact yardage.</p>

      <h2 id="throw" className={h2}>How Much Binding for a Throw Quilt?</h2>
      <p className={p}>Preset ~60×70 in plus your strip and fabric settings.</p>

      <h2 id="twin" className={h2}>How Much Binding for a Twin Quilt?</h2>
      <p className={p}>Preset ~70×90 in.</p>

      <h2 id="queen" className={h2}>How Much Binding for a Queen Quilt?</h2>
      <p className={p}>Preset ~90×100 in.</p>

      <h2 id="king" className={h2}>How Much Binding for a King Quilt?</h2>
      <p className={p}>Preset ~110×110 in — larger perimeter means more strips.</p>

      <h2 id="waste" className={h2}>How to Reduce Fabric Waste</h2>
      <p className={p}>
        Match strip width to leftover lengths, tune J, and round purchases to store
        increments.
      </p>

      <h2 id="attach" className={h2}>How to Attach Quilt Binding</h2>
      <p className={p}>
        Sew to the front with a consistent seam, miter corners, then finish on the
        back.
      </p>

      <h2 id="finish" className={h2}>How to Finish Quilt Binding</h2>
      <p className={p}>
        Hand-stitch or machine topstitch the folded edge; join ends with a planned
        seam.
      </p>

      <h2 id="mistakes" className={h2}>Common Quilt Binding Mistakes</h2>
      <p className={p}>
        Forgetting allowance, ignoring join loss, and using labeled WOF as usable
        width.
      </p>

      <h2 id="choose" className={h2}>How to Choose Binding Fabric</h2>
      <p className={p}>
        Contrast or match the quilt; prefer fabrics that press well and wear at the
        edge.
      </p>

      <h2 id="examples" className={h2}>Quilt Binding Calculation Examples</h2>
      <p className={p}>
        60×80 in → P=280, A=12 → Lb=292. F=42, J=2.5 → N=8, Fl=20 in ≈ 0.56 yd; round
        to 0.75 yd at ¼-yard increments.
      </p>

      <h2 id="related" className={h2}>Related Calculators</h2>
      <p className={p}>
        See the <Link href="/tools/quilt-calculator">Quilt Calculator</Link>,{' '}
        <Link href="/tools/hexagon-quilt-calculator">Hexagon Quilt Calculator</Link>,
        or <Link href="/tools/fabric-calculator">Fabric Calculator</Link>. Related
        cards load from the live catalog.
      </p>

      <h2 id="quilt-binding-faq" className={h2}>Frequently Asked Questions</h2>
      <div className="not-prose mt-4">
        <FAQAccordion faqs={[...QUILT_BINDING_FAQS]} />
      </div>
    </article>
  );
}
