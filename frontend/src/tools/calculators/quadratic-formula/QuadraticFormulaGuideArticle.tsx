import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { QF_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';
const amberClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function QuadraticFormulaGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="qf-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Solve second-degree equations with the quadratic formula. Review the
          discriminant, real or complex roots, vertex, and a live parabola graph.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="qf-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the quadratic formula?
        </h2>
        <p className="mt-3">
          For ax² + bx + c = 0 with a ≠ 0, every root is given by the formula
          below. The ± yields up to two solutions.
        </p>
        <div className={`mt-4 ${amberClass}`}>
          x = (−b ± √(b² − 4ac)) / (2a)
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          The formula works even when simple factorization is unavailable.
        </p>
      </section>

      <section id="qf-coeff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Coefficients of a quadratic equation
        </h2>
        <p className="mt-3">
          a is the x² coefficient, b the x coefficient, and c the constant.
          Preserve signs when substituting.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          2x² + 5x − 3 = 0 → a = 2, b = 5, c = −3
        </div>
      </section>

      <section id="qf-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the quadratic formula solver
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Select standard, vertex, or factored form.</li>
          <li>Enter the required parameters.</li>
          <li>Optionally enable decimal approximations.</li>
          <li>Read Δ, roots, vertex, graph, and steps.</li>
        </ol>
      </section>

      <section id="qf-negative" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Solving quadratic equations with a negative discriminant
        </h2>
        <p className="mt-3">
          If Δ &lt; 0 there are no real x-intercepts. Roots are complex
          conjugates (−b ± i√(−Δ))/(2a).
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          x² + 2x + 5 = 0 → Δ = −16 → x = −1 ± 2i
        </div>
      </section>

      <section id="qf-golden" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Application: golden ratio
        </h2>
        <p className="mt-3">
          The equation φ² − φ − 1 = 0 yields φ = (1 ± √5)/2. The positive root
          (1 + √5)/2 ≈ 1.618 is the golden ratio.
        </p>
        <div className={`mt-4 ${amberClass}`}>φ = (1 + √5) / 2</div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="qf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...QF_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/discriminant-calculator"
            >
              Discriminant Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/factoring-trinomials-calculator"
            >
              Factoring Trinomials Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/graphing-quadratic-inequalities-calculator"
            >
              Graphing Quadratic Inequalities Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/perfect-square-trinomial-calculator"
            >
              Perfect Square Trinomial Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
