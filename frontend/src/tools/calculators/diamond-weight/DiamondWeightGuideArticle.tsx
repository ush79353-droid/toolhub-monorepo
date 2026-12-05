import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DiamondIllustration } from '../diamond-carat/DiamondIllustration';
import {
  CARAT_CONVERSION_ROWS,
  DW_FAQS,
  FORMULA_ROWS,
  GIRDLE_ROWS,
} from './content';
import { DIAMOND_SHAPES } from './types';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function DiamondWeightGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Diamond Weight Calculator estimates carat weight from a diamond’s
          shape and measured outline dimensions. Shape matters: two stones with
          the same length and width can weigh differently if depth or cut style
          changes. Results are estimates—not laboratory scale readings.
        </p>
      </section>

      <section id="what-is-carat" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What Is a Carat?</h2>
        <p className="mt-3 text-muted-foreground">
          One metric carat equals 200 milligrams (0.2 grams). Carat measures
          mass, not face-up size—equal carat weights can look different when
          cut proportions change.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Carats</th>
                <th className="px-3 py-2 font-medium">Grams</th>
                <th className="px-3 py-2 font-medium">Milligrams</th>
              </tr>
            </thead>
            <tbody>
              {CARAT_CONVERSION_ROWS.map((row) => (
                <tr key={row.carats} className="border-t border-border">
                  <td className="px-3 py-2 font-medium text-accent">
                    {row.carats}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.grams}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.mg}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="one-carat-price" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What&apos;s the 1-Carat Diamond Price?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Retail price depends on cut, color, clarity, shape, certification, and
          market conditions—not carat weight alone. This calculator estimates
          weight only and does not quote market prices.
        </p>
        <div className={calloutClass}>
          For related estimation tools, see the{' '}
          <Link
            href="/tools/diamond-carat-calculator"
            className="text-primary hover:underline"
          >
            Diamond Carat Calculator
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/mm-to-carat-calculator"
            className="text-primary hover:underline"
          >
            mm to Carat Calculator
          </Link>
          .
        </div>
      </section>

      <section id="diamond-shapes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Diamond Shapes</h2>
        <p className="mt-3 text-muted-foreground">
          Supported outlines: Round, Oval, Princess, Emerald, Cushion, Radiant,
          Pear, Marquise, Heart, and Asscher. Each uses a shape-specific
          volumetric coefficient because outlines pack volume differently.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {DIAMOND_SHAPES.map((shape) => (
            <DiamondIllustration key={shape} shape={shape} />
          ))}
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate the Diamond Weight?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the diamond shape.</li>
          <li>Measure diameter (round) or length and width (fancy).</li>
          <li>Measure depth.</li>
          <li>Choose mm, cm, or in.</li>
          <li>Optionally set girdle thickness and correction factors.</li>
          <li>Read the estimated carat weight.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-medium">Worked round example</p>
          <p>Diameter 6.5 mm · Depth 3.9 mm</p>
          <p>6.5² × 3.9 × 0.0061 ≈ 1.005 ct (before optional GT/WC/AF)</p>
        </div>
      </section>

      <section id="girdle-factors" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Girdle Thickness and Diamond Correction Factors
        </h2>
        <p className="mt-3 text-muted-foreground">
          The girdle is the thin band around the stone’s widest outline. Thicker
          girdles add mass; thinner girdles reduce it. Optional weight-correction
          (WC) and adjustment (AF) multipliers tune non-standard proportions.
          These factors are estimation helpers—not universal industry standards.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Girdle</th>
                <th className="px-3 py-2 font-medium">GT factor</th>
              </tr>
            </thead>
            <tbody>
              {GIRDLE_ROWS.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-2 text-accent">{row.label}</td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.factor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="diamond-formulas" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Diamond Weight Formulas
        </h2>
        <p className="mt-3 text-muted-foreground">
          Dimensions convert to millimeters first. Output is estimated carats.
          Coefficients match Omega’s Diamond Carat / Carat Weight trade chart.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Shape</th>
                <th className="px-3 py-2 font-medium">Coefficient</th>
                <th className="px-3 py-2 font-medium">Formula</th>
              </tr>
            </thead>
            <tbody>
              {FORMULA_ROWS.map((row) => (
                <tr key={row.shape} className="border-t border-border">
                  <td className="px-3 py-2 font-medium text-accent">
                    {row.label}
                  </td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {row.coefficient}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.formula}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related Calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/diamond-carat-calculator"
              className="text-primary hover:underline"
            >
              Diamond Carat Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/mm-to-carat-calculator"
              className="text-primary hover:underline"
            >
              mm to Carat Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/carat-weight-calculator"
              className="text-primary hover:underline"
            >
              Carat Weight Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="dw-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DW_FAQS]} />
        </div>
      </section>
    </article>
  );
}
