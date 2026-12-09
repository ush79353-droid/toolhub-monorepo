import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PD_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';
const amberClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function PolynomialDivisionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pd-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Divide one polynomial by another to find the quotient and remainder.
          Choose long division for any nonzero divisor, or synthetic division
          when the divisor is linear.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pd-division" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Polynomial division
        </h2>
        <p className="mt-3">
          Dividend P(x), divisor D(x), quotient Q(x), and remainder R(x) satisfy
          the division algorithm.
        </p>
        <div className={`mt-4 ${amberClass}`}>
          P(x) = D(x)·Q(x) + R(x), deg(R) &lt; deg(D)
        </div>
      </section>

      <section id="pd-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Polynomial division formula
        </h2>
        <div className={`mt-4 ${amberClass}`}>P(x) = D(x)Q(x) + R(x)</div>
        <p className="mt-3">
          When R = 0, P is exactly divisible and Q = P/D.
        </p>
      </section>

      <section id="pd-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to do polynomial division
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Write both polynomials in descending powers.</li>
          <li>Fill missing powers with zero coefficients.</li>
          <li>Divide leading terms; multiply; subtract; repeat.</li>
          <li>Stop when deg(remainder) &lt; deg(divisor).</li>
        </ol>
      </section>

      <section id="pd-long" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Polynomial long division
        </h2>
        <p className="mt-3">
          Example: (2x³ + 3x² − 5x + 6) ÷ (x + 2) → Q = 2x² − x − 3, R = 12.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (2x³ + 3x² − 5x + 6)/(x + 2) = 2x² − x − 3 + 12/(x + 2)
        </div>
      </section>

      <section id="pd-synthetic" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Synthetic division
        </h2>
        <p className="mt-3">
          For a linear divisor written as a(x − r), bring coefficients down,
          multiply by r, and add. The last entry is the remainder; the others
          are quotient coefficients (scaled by 1/a when needed).
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          Use long division when the divisor is not linear.
        </p>
      </section>

      <section id="pd-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this polynomial division calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter P(x).</li>
          <li>Enter D(x).</li>
          <li>Choose long or synthetic division.</li>
          <li>Read Q, R, and the step-by-step working.</li>
        </ol>
      </section>

      <section id="pd-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Worked examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (x² + 5x + 6)/(x + 2) = x + 3
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          (x² + 1)/(x + 1) = x − 1 + 2/(x + 1)
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          (x³ − 8)/(x − 2) = x² + 2x + 4
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          (x + 1)/(x² + 2) = 0 + (x + 1)/(x² + 2)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PD_FAQS]} />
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
              href="/tools/multiplying-polynomials-calculator"
            >
              Multiplying Polynomials Calculator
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
              href="/tools/foil-calculator"
            >
              FOIL Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
