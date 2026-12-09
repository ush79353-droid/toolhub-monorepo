import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CU_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function CubicEquationGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cu-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a cubic equation?
        </h2>
        <p className="mt-3">
          A cubic equation is a degree-three polynomial equation. The general
          form is ax³ + bx² + cx + d = 0 with a ≠ 0. Over the complexes it always
          has three roots counting multiplicity.
        </p>
        <div className={`mt-4 ${formulaClass}`}>ax³ + bx² + cx + d = 0</div>
      </section>

      <section id="cu-solve" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to solve a cubic equation
        </h2>
        <p className="mt-3">
          Useful methods include factoring, the rational root theorem, Cardano’s
          formula, and numerical solvers. This calculator uses a depressed cubic
          plus either the trigonometric identity (three real roots) or Cardano
          (one real + two complex).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cu-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Cubic equation formula
        </h2>
        <p className="mt-3">
          Divide by a, then substitute x = t − A/3 to remove the quadratic term:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          t³ + pt + q = 0
          <br />
          p = B − A²/3, q = 2A³/27 − AB/3 + C
        </div>
      </section>

      <section id="cu-hand" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to solve a cubic equation by hand
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Identify a, b, c, d.</li>
          <li>Test simple rational roots and factor if possible.</li>
          <li>Otherwise depress the cubic and apply Cardano/trig.</li>
          <li>Shift roots back by −A/3 and verify by substitution.</li>
        </ol>
      </section>

      <section id="cu-cardano" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the cubic equation formula?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          D = (q/2)² + (p/3)³
          <br />
          u = ∛(−q/2 + √D), v = ∛(−q/2 − √D)
          <br />
          x = u + v − A/3
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          When D &lt; 0 (three real roots), prefer the cosine form to avoid
          unnecessary complex intermediate values.
        </p>
      </section>

      <section id="cu-disc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Discriminant of a cubic equation
        </h2>
        <div className={`mt-4 ${formulaClass}`}>Δ = −4p³ − 27q²</div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Discriminant</th>
                <th className="py-2 font-semibold">Nature of roots</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Δ &gt; 0</td>
                <td className="py-2">Three distinct real roots</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Δ = 0</td>
                <td className="py-2">Repeated real roots</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Δ &lt; 0</td>
                <td className="py-2">One real + two complex conjugates</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="cu-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Cubic equation examples
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>x³ − 6x² + 11x − 6 = 0 → 1, 2, 3</li>
          <li>x³ + 1 = 0 → −1 and ½ ± i√3/2</li>
          <li>x³ − 3x + 2 = 0 → 1 (double), −2</li>
        </ul>
      </section>

      <section id="cu-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CU_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/completing-the-square-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Completing the Square Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/complex-number-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Complex Number Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/complex-root-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Complex Root Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
