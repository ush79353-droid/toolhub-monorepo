import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TABLECLOTH_SIZE_CHART } from './chart-data';
import { TABLECLOTH_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function TableclothGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Tablecloth Size Calculator – Find the Right Tablecloth Dimensions
      </h2>
      <p className={p}>
        Size a finished tablecloth from table shape, tabletop measurements, and
        desired drop (overhang). Optional fabric planning adds hem allowance and
        bolt-width checks. Formulas match the interactive calculator above.
      </p>

      <h2 id="what" className={h2}>
        What Is a Tablecloth Size Calculator?
      </h2>
      <p className={p}>
        A tool that converts table dimensions and overhang preference into
        recommended cloth length, width, or diameter — plus surface area and
        optional cut sizes.
      </p>

      <h2 id="measure-table" className={h2}>
        How to Measure a Table for a Tablecloth
      </h2>
      <p className={p}>
        Measure the flat top only. For rectangles and ovals, record length and
        width. For squares, one side. For rounds, the diameter through the
        center. Measure height if you want a floor-length drop.
      </p>

      <h2 id="drop" className={h2}>
        Understanding Tablecloth Drop
      </h2>
      <p className={p}>
        Drop is how far the cloth hangs below the tabletop edge on each side.
        Finished size adds twice that amount so both opposite sides match.
      </p>

      <h2 id="rect-formula" className={h2}>
        Rectangular Tablecloth Size Formula
      </h2>
      <p className={p}>
        L_c = L_t + 2D and W_c = W_t + 2D. Example: 180 × 90 cm table with 20 cm
        drop → 220 × 130 cm cloth. Area A = L_c × W_c = 28,600 cm².
      </p>

      <h2 id="square-formula" className={h2}>
        Square Tablecloth Size Formula
      </h2>
      <p className={p}>
        S_c = S_t + 2D. Example: 100 cm side with 25 cm drop → 150 × 150 cm.
        Area = S_c² = 22,500 cm².
      </p>

      <h2 id="round-formula" className={h2}>
        Round Tablecloth Size Formula
      </h2>
      <p className={p}>
        D_c = D_t + 2D. Example: 120 cm diameter with 25 cm drop → 170 cm
        diameter. Area A = π(D_c/2)² ≈ 22,698 cm².
      </p>

      <h2 id="oval-formula" className={h2}>
        Oval Tablecloth Size Formula
      </h2>
      <p className={p}>
        Use the same bounding rule: L_c = L_t + 2D, W_c = W_t + 2D. Example:
        180 × 100 cm with 20 cm drop → 220 × 140 cm. Ellipse area of finished
        axes: A = π L_c W_c / 4. This is a practical approximation — drop is not
        perfectly uniform around every point of an elliptical edge.
      </p>

      <h2 id="calc-drop" className={h2}>
        How to Calculate Tablecloth Drop
      </h2>
      <p className={p}>
        Pick a preset (short / standard / formal), enter a custom length, or use
        floor-length: D = table height − clearance.
      </p>

      <h2 id="casual-formal" className={h2}>
        Casual vs. Formal Tablecloth Drop
      </h2>
      <p className={p}>
        Casual overhangs stay shorter for chairs and traffic. Formal overhangs
        hang lower for a dressed look. Omega presets use about 6 in short, 8 in
        standard, and 12 in formal as guidance — not universal rules.
      </p>

      <h2 id="measure-round" className={h2}>
        How to Measure a Round Table
      </h2>
      <p className={p}>
        Stretch a tape across the widest center diameter. Avoid including
        pedestal feet below the top.
      </p>

      <h2 id="measure-oval" className={h2}>
        How to Measure an Oval Table
      </h2>
      <p className={p}>
        Measure the longest centerline (major axis) and the widest cross
        measurement (minor axis). If you enter width greater than length, this
        tool reorders axes as major ≥ minor.
      </p>

      <h2 id="measure-rect" className={h2}>
        How to Measure a Rectangular Table
      </h2>
      <p className={p}>
        Measure length and width of the usable top. Include leaves only if they
        will stay in during use.
      </p>

      <h2 id="overhang" className={h2}>
        How Much Tablecloth Overhang Should I Use?
      </h2>
      <p className={p}>
        Match setting, fabric weight, and chair clearance. Prefer a consistent
        drop on all sides of rectangular and square tables.
      </p>

      <h2 id="floor-length" className={h2}>
        Floor-Length Tablecloth Calculation
      </h2>
      <p className={p}>
        D = H − C. Example: height 75 cm, clearance 2 cm → D = 73 cm. On a
        180 × 90 cm table → 326 × 236 cm cloth. Watch trip hazards and bulk.
      </p>

      <h2 id="choose" className={h2}>
        How to Choose the Right Tablecloth Size
      </h2>
      <p className={p}>
        Start from measured table size, choose drop for the occasion, then
        compare retail sizes to your calculated finished dimensions.
      </p>

      <h2 id="dining" className={h2}>
        Tablecloth Sizes for Dining Tables
      </h2>
      <p className={p}>
        Everyday dining often uses mid-range drops so diners can sit comfortably.
        Enter your exact top size rather than relying only on seat count.
      </p>

      <h2 id="wedding" className={h2}>
        Tablecloth Sizes for Wedding Tables
      </h2>
      <p className={p}>
        Ceremony and reception tables frequently use longer formal or
        floor-length drops. Round guest tables use D_c = D_t + 2D.
      </p>

      <h2 id="banquet" className={h2}>
        Tablecloth Sizes for Banquet Tables
      </h2>
      <p className={p}>
        Banquet rectangles (for example 8 ft × 30 in) still follow L + 2D and
        W + 2D. Confirm width — banquet tops are often narrower than dining
        tables.
      </p>

      <h2 id="coffee" className={h2}>
        Tablecloth Sizes for Coffee Tables
      </h2>
      <p className={p}>
        Coffee tables usually use shorter drops so fabric does not drag. Measure
        height if you want a near-floor look.
      </p>

      <h2 id="chart" className={h2}>
        Standard Tablecloth Size Chart
      </h2>
      <p className={p}>
        Chart values below are generated from the same formulas as the
        calculator (casual ≈ short preset, formal ≈ formal preset). Preferred
        overhang still varies by setting and fabric.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3">Table</th>
              <th className="py-2 pr-3">Casual cloth</th>
              <th className="py-2 pr-3">Formal cloth</th>
              <th className="py-2">Note</th>
            </tr>
          </thead>
          <tbody>
            {TABLECLOTH_SIZE_CHART.map((row) => (
              <tr
                key={`guide-${row.shape}-${row.tableLabel}`}
                className="border-b border-border/60"
              >
                <td className="py-2 pr-3">{row.tableLabel}</td>
                <td className="py-2 pr-3 tabular-nums">{row.casualLabel}</td>
                <td className="py-2 pr-3 tabular-nums">{row.formalLabel}</td>
                <td className="py-2 text-muted-foreground">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="drop-examples" className={h2}>
        Tablecloth Drop Examples
      </h2>
      <p className={p}>
        180 × 90 cm + 20 cm drop → 220 × 130 cm. Square 100 cm + 25 cm →
        150 × 150 cm. Round 120 cm + 25 cm → 170 cm diameter.
      </p>

      <h2 id="fabric" className={h2}>
        Tablecloth Fabric Requirements
      </h2>
      <p className={p}>
        Finished surface area is not the same as fabric yardage. Cut size adds
        hem; bolt length depends on whether the cut piece fits the fabric width.
      </p>

      <h2 id="fabric-width" className={h2}>
        Fabric Width Considerations
      </h2>
      <p className={p}>
        If cut width exceeds bolt width, try rotating the piece. If neither
        orientation fits, seams or a wider bolt are required — this calculator
        reports that limitation instead of inventing yardage.
      </p>

      <h2 id="hem" className={h2}>
        Hem Allowance Calculation
      </h2>
      <p className={p}>
        Cut = finished + 2 × hem per edge. Example: 220 × 130 cm with 2 cm hem →
        224 × 134 cm. Round cloths use cut diameter = D_c + 2H_a (planned as a
        square of that diameter for simple layout).
      </p>

      <h2 id="mistakes" className={h2}>
        Common Tablecloth Measurement Mistakes
      </h2>
      <p className={p}>
        Measuring skirted furniture instead of the top, forgetting 2× drop,
        mixing units, assuming oval drop is perfectly even, and treating finished
        area as purchase yardage.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm sm:text-base">
        <li>
          <Link href="/tools/curtain-size-calculator" className="text-primary">
            Curtain Size Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/curtain-panel-calculator" className="text-primary">
            Curtain Panel Calculator
          </Link>
        </li>
        <li>
          <Link href="/tools/quilt-calculator" className="text-primary">
            Quilt Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/quilt-binding-calculator"
            className="text-primary"
          >
            Quilt Binding Calculator
          </Link>
        </li>
      </ul>

      <h2 id="tablecloth-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TABLECLOTH_FAQS]} />
      </div>
    </article>
  );
}
