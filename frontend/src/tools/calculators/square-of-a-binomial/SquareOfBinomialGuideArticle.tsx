import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { SOB_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function SquareOfBinomialGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="sob-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the square of a binomial?
        </h2>
        <p className="mt-3">
          A binomial has two terms. Squaring it means multiplying it by itself.
          The result is a perfect square trinomial.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (a + b)² = a² + 2ab + b²
          <br />
          (a − b)² = a² − 2ab + b²
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="sob-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Binomial square formula
        </h2>
        <p className="mt-3">
          Square the first term, take twice the product (sign follows + or −),
          then square the second term. For a linear binomial:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (ax + b)² = a²x² + 2abx + b²
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Do not write (a + b)² = a² + b² — the middle term 2ab is required.
        </p>
      </section>

      <section id="sob-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this square of a binomial calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose simple (a±b)² or linear (ax+b)² mode.</li>
          <li>Enter the terms or coefficients.</li>
          <li>Optionally enable the solver with m and/or c.</li>
          <li>Read the expanded result and step-by-step working.</li>
        </ol>
      </section>

      <section id="sob-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Worked examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (3 + 2)² = 9 + 12 + 4 = 25
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          (x + 4)² = x² + 8x + 16
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          (2x + 3)² = 4x² + 12x + 9
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          (3x − 5)² = 9x² − 30x + 25
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          (17x + 210)² = 289x² + 7140x + 44100
        </div>
      </section>

      <section id="sob-mistakes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Common mistakes when squaring a binomial
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Forgetting the middle term 2ab.</li>
          <li>Using the wrong sign for a difference.</li>
          <li>Confusing (a + b)² with a² − b² (difference of squares).</li>
        </ul>
      </section>

      <section id="sob-pst" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are perfect square trinomials?
        </h2>
        <p className="mt-3">
          Squaring a binomial always produces a perfect square trinomial that
          factors back as (a ± b)².
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          a² + 2ab + b² = (a + b)²
          <br />
          a² − 2ab + b² = (a − b)²
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="sob-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...SOB_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/perfect-square-trinomial-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Perfect Square Trinomial Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/multiplying-binomials-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Multiplying Binomials Calculator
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
              href="/tools/quadratic-formula-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Quadratic Formula Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
