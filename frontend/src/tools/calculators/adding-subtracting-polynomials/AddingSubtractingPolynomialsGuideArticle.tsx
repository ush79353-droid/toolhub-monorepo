import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { ASP_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';

export function AddingSubtractingPolynomialsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="asp-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Welcome to Omega&apos;s adding and subtracting polynomials calculator —
          find sums and differences by combining like terms in a few steps.
        </p>
        <p className="mt-3">
          Addition and subtraction are simpler than multiplication, but it is
          easy to mix up which terms match. This tool walks through the process
          and shows the simplified result.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="asp-terms" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Polynomials, monomials, binomials
        </h2>
        <p className="mt-3">
          A polynomial is an expression with variables, coefficients, and
          non-negative integer exponents. Special cases:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Monomial — one term (x, 3x², −5x³)</li>
          <li>Binomial — two terms (x + 2, 3x² − 5x)</li>
          <li>Trinomial — three terms (x² + 3x + 2)</li>
        </ul>
        <div className={`mt-4 ${formulaClass}`}>
          P(x) = aₙxⁿ + ⋯ + a₂x² + a₁x + a₀
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          The degree is the highest exponent with a nonzero coefficient. The
          constant term is a₀.
        </p>
      </section>

      <section id="asp-add" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to add polynomials?
        </h2>
        <p className="mt-3">
          Add matching powers: combine coefficients of like terms.
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Arrange both polynomials by descending powers.</li>
          <li>Identify terms with the same exponent.</li>
          <li>Add their coefficients.</li>
          <li>Keep the variable and exponent unchanged.</li>
          <li>Simplify (drop zero terms).</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          (2x² + 3x + 4) + (x² + 5x + 2) = 3x² + 8x + 6
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Only like terms can be combined. Different exponents cannot be added
          into a single term.
        </p>
      </section>

      <section id="asp-sub" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to subtract polynomials?
        </h2>
        <p className="mt-3">
          Subtracting Q is the same as adding the opposite of Q — change every
          sign in Q, then combine like terms.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (3x² + 5x + 7) − (x² + 2x + 3) = 2x² + 3x + 4
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Change the sign of every term in the second polynomial before
          combining.
        </p>
      </section>

      <section id="asp-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example: using the adding and subtracting polynomials calculator
        </h2>
        <p className="mt-3">
          Let P(x) = 4x³ + 2x² + 3x + 1 and Q(x) = 2x³ + 5x² − x + 2.
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose Add polynomials.</li>
          <li>Set both degrees to 3.</li>
          <li>Enter a₃…a₀ = 4, 2, 3, 1 and b₃…b₀ = 2, 5, −1, 2.</li>
          <li>Read the automatic result.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          P + Q = 6x³ + 7x² + 2x + 3
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          P − Q = 2x³ − 3x² + 4x − 1
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="asp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ASP_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/slope-percentage-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Slope Percentage Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Dedicated polynomial multiply / degree / quadratic tools will link
          here once those catalog rows are developed.
        </p>
      </section>
    </div>
  );
}
