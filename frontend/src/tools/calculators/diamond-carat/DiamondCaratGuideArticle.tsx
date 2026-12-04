import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DIAMOND_CARAT_FAQS } from './content';
import { DIAMOND_SHAPE_LABELS, DIAMOND_SHAPES, SHAPE_COEFFICIENT } from './types';

const calloutClass =
  'mt-4 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground';

export function DiamondCaratGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Diamond carat weight
        </h2>
        <p className="mt-3 text-muted-foreground">
          A diamond carat is a unit of mass: one carat equals 200 milligrams
          (0.2 grams). Carat is not the same as face-up size—two diamonds with
          similar outline measurements can weigh differently when depth, girdle,
          or proportions change. Shape-specific coefficients reflect how each
          cut distributes material.
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the carats of a diamond?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Estimate weight from physical dimensions and a shape-specific
          coefficient, then apply optional multipliers:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="font-medium text-accent">L, W, D</strong> —
            length, width, and depth in millimeters (round stones use average
            diameter instead of separate L/W).
          </li>
          <li>
            <strong className="font-medium text-accent">Shape coefficient</strong>{' '}
            — verified trade volumetric factor for the selected cut.
          </li>
          <li>
            <strong className="font-medium text-accent">GT</strong> — girdle
            thickness multiplier (medium = 1).
          </li>
          <li>
            <strong className="font-medium text-accent">WC</strong> — weight
            correction factor (multiplier, default 1).
          </li>
          <li>
            <strong className="font-medium text-accent">AF</strong> — adjustment
            factor (multiplier, default 1).
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Round: diameter² × depth × 0.0061 × WC × GT × AF. Fancy shapes: L × W
          × D × shape coefficient × WC × GT × AF.
        </p>
        <div className={calloutClass}>
          Enter dimensions in millimeters (or convert via the unit selectors)
          and select the correct diamond shape. Incorrect dimensions or
          multipliers will change the estimate.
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
          Coefficients match Omega&apos;s Carat Weight trade chart for shared
          shapes; baguette (0.0097) and trillion (0.0057) extend that chart for
          rectangular baguette and triangular trillion estimators.
        </p>
      </section>

      <section id="adjustments" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Girdle thickness, weight correction, and adjustment factor
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="font-medium text-accent">Girdle thickness (GT)</strong>{' '}
          is a multiplier that accounts for thicker or thinner girdles relative
          to a medium baseline of 1.0.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="font-medium text-accent">
            Weight correction factor (WC)
          </strong>{' '}
          is a multiplier for stones whose proportions differ from standard
          assumptions. Leave at 1 when you have no correction.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="font-medium text-accent">Adjustment factor (AF)</strong>{' '}
          is an additional multiplier for shape-specific or proportion-related
          fine-tuning. Neutral default is 1.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other similar tools
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/carat-weight-calculator"
              className="text-primary hover:underline"
            >
              Carat Weight Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Diamond Weight and mm-to-carat conversion tools are linked only when
          those Omega routes are developed.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DIAMOND_CARAT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
