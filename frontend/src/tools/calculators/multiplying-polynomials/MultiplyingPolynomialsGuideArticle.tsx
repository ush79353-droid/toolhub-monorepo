import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { MP_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';
const amberClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function MultiplyingPolynomialsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="mp-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Multiply two polynomials of any supported degree: pick each degree,
          enter coefficients, and the calculator expands the product, combines
          like terms, and shows the simplified result.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="mp-terms" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Polynomials, monomials, binomials
        </h2>
        <p className="mt-3">
          A polynomial is a sum of terms with non-negative integer powers of a
          variable. Named by term count: monomial (one), binomial (two),
          trinomial (three). The degree is the highest power with a nonzero
          coefficient.
        </p>
        <div className={`mt-4 ${formulaClass}`}>x + 2</div>
        <div className={`mt-2 ${formulaClass}`}>x² + 3x + 2</div>
        <div className={`mt-2 ${formulaClass}`}>2x³ − 4x + 1</div>
      </section>

      <section id="mp-monomials" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Multiplying monomials
        </h2>
        <p className="mt-3">
          Multiply coefficients and add exponents of the same variable.
        </p>
        <div className={`mt-4 ${amberClass}`}>
          (a xᵐ)(b xⁿ) = a b xᵐ⁺ⁿ
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          (3x²)(4x³) = 12x⁵
        </div>
      </section>

      <section id="mp-mono-poly" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Multiplying a polynomial by a monomial
        </h2>
        <p className="mt-3">
          Distribute the monomial across every term of the polynomial.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          2x(3x² + 4x − 5) = 6x³ + 8x² − 10x
        </div>
      </section>

      <section id="mp-multiply" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Multiplication of polynomials
        </h2>
        <p className="mt-3">
          Every term of P₁ multiplies every term of P₂. Collect coefficients of
          equal powers, then write descending powers of x.
        </p>
        <div className={`mt-4 ${amberClass}`}>
          cₖ = Σᵢ₊ⱼ₌ₖ aᵢ bⱼ
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          That sum is polynomial convolution: each product power k gets every
          pair of factors whose exponents add to k.
        </p>
      </section>

      <section id="mp-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example: using the multiplying polynomials calculator
        </h2>
        <p className="mt-3">
          Let P₁(x) = 2x² + 3x + 1 and P₂(x) = x³ − 2x + 4. Set degrees 2 and
          3, enter the coefficients, and read the automatic expansion.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (2x² + 3x + 1)(x³ − 2x + 4) = 2x⁵ + 3x⁴ − 3x³ + 2x² + 10x + 4
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="mp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MP_FAQS]} />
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
              href="/tools/multiplying-binomials-calculator"
            >
              Multiplying Binomials Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/adding-and-subtracting-polynomials-calculator"
            >
              Adding and Subtracting Polynomials Calculator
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
