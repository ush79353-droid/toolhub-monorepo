import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { RZ_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function RationalZerosGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="rz-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a rational zero?
        </h2>
        <p className="mt-3">
          A rational zero is a rational number r = p/q that makes a polynomial
          equal zero: P(r) = 0. Possible candidates are not automatically actual
          zeros — each must be tested.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="rz-theorem" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Rational Root Theorem (Rational Zero Theorem)
        </h2>
        <p className="mt-3">
          For P(x) = aₙxⁿ + ⋯ + a₁x + a₀, if p/q is a rational zero in lowest
          terms, then p divides a₀ and q divides aₙ.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          Possible zeros = ± (factors of a₀) / (factors of aₙ)
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          The theorem lists possible rational zeros — not guaranteed zeros.
        </p>
      </section>

      <section id="rz-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find all possible rational zeros
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Write P(x) in standard form.</li>
          <li>Identify aₙ and a₀.</li>
          <li>List integer factors of each.</li>
          <li>Form ±p/q, reduce, and remove duplicates.</li>
          <li>If a₀ = 0, factor out xᵏ first, then apply the theorem.</li>
        </ol>
      </section>

      <section id="rz-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this rational zeros calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Select the polynomial degree.</li>
          <li>Enter coefficients (use 0 for missing terms).</li>
          <li>Review the live P(x) preview.</li>
          <li>Read candidates, verified roots, and optional synthetic division.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          Example: x³ + 2x − 3 → enter 1, 0, 2, −3.
        </p>
      </section>

      <section id="rz-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Worked examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          x³ − 6x² + 11x − 6 → zeros 1, 2, 3
          <br />
          P(x) = (x − 1)(x − 2)(x − 3)
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          2x² − 5x + 2 → zeros 1/2, 2
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          2x³ − 3x² − 8x + 12 → zeros 3/2, 2, −2
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          x² − 2 → no rational zeros
        </div>
      </section>

      <section id="rz-actual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find actual rational zeros
        </h2>
        <p className="mt-3">
          Test each candidate with direct substitution or synthetic division.
          Only values with P(r) = 0 (remainder 0) are actual rational zeros.
          Synthetic division then factors out (x − r) and lowers the degree.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="rz-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...RZ_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/polynomial-division-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Polynomial Division Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/quadratic-formula-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Quadratic Formula Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/factoring-trinomials-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Factoring Trinomials Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/multiplying-polynomials-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Multiplying Polynomials Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
