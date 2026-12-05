import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MM_TO_CARAT_FAQS } from './content';
import {
  DIAMOND_SHAPE_LABELS,
  DIAMOND_SHAPES,
  SHAPE_COEFFICIENT,
} from './types';

const calloutClass =
  'mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground';

export function MmToCaratGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="mm-to-carat" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Diamond mm to Carat Conversion
        </h2>
        <p className="mt-3 text-muted-foreground">
          Millimeters measure diamond dimensions (length, width, depth, or
          diameter). Carats measure mass. There is no universal direct
          millimeter-to-carat conversion constant—weight depends on shape,
          proportions, and depth. Two diamonds with the same diameter can weigh
          differently when depth or girdle thickness changes.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>1 carat = 200 milligrams</li>
          <li>1 carat = 0.2 grams</li>
          <li>1 carat ≈ 0.007055 ounces</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Those facts convert mass units only. Estimating carats from millimeters
          requires a shape-specific volumetric formula.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the mm to Carat Calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the diamond shape from the dropdown.</li>
          <li>Enter the required dimensions in millimeters (default).</li>
          <li>For round diamonds, enter diameter and depth.</li>
          <li>For other shapes, enter length, width, and depth.</li>
          <li>
            Expand Adjustments (optional) if you need girdle or shape/weight
            corrections.
          </li>
          <li>Select girdle thickness and/or enter a correction factor.</li>
          <li>Review the estimated carat weight.</li>
          <li>Share or reload as needed.</li>
        </ol>
        <div className={calloutClass}>
          Remember that you can also make corrections to the estimated weight
          using girdle thickness and shape adjustment factors. Use verified
          values for the selected diamond shape.
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/50 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Diamond Shape</th>
                <th className="px-3 py-2 font-semibold">Measurements</th>
                <th className="px-3 py-2 font-semibold">Coefficient</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {DIAMOND_SHAPES.map((shape) => (
                <tr key={shape} className="border-t border-border">
                  <td className="px-3 py-2">{DIAMOND_SHAPE_LABELS[shape]}</td>
                  <td className="px-3 py-2">
                    {shape === 'round'
                      ? 'Diameter, depth'
                      : 'Length, width, depth'}
                  </td>
                  <td className="px-3 py-2 tabular-nums">
                    {SHAPE_COEFFICIENT[shape]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Round example: 6 mm diameter × 2 mm depth → 6 × 6 × 2 × 0.0061 =
          0.4392 ct (≈ 0.439 ct) before optional corrections.
        </p>
      </section>

      <section id="corrections" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Shape Correction and Girdle Thickness Factors in mm to ct Conversion
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Girdle Thickness
        </h3>
        <p className="mt-2 text-muted-foreground">
          The girdle is the thin rim around the diamond&apos;s widest part.
          Unusually thick or thin girdles change physical weight even when
          outline dimensions look similar. This calculator applies a documented
          multiplier (medium = 1.0) when you select a girdle setting.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Shape / Weight Correction Factor
        </h3>
        <p className="mt-2 text-muted-foreground">
          Diamond shapes have different geometric proportions. A round formula
          cannot be reused for oval or marquise stones—each shape has its own
          coefficient. An optional shape/weight correction multiplier (default
          1) lets you adjust for known non-standard proportions without changing
          the base coefficient table.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">More Diamond Tools</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/diamond-carat-calculator"
              className="text-primary hover:underline"
            >
              Diamond Carat Calculator
            </Link>{' '}
            — estimate carat weight with GT/WC/AF multipliers.
          </li>
          <li>
            <Link
              href="/tools/carat-weight-calculator"
              className="text-primary hover:underline"
            >
              Carat Weight Calculator
            </Link>{' '}
            — related volumetric diamond weight estimates.
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...MM_TO_CARAT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
