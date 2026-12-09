import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PST_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-border bg-muted/20 px-4 py-3 font-medium tabular-nums text-accent';
const amberClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function PerfectSquareTrinomialGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pst-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          The Perfect Square Trinomial Calculator checks whether ax² + bx + c
          can be written as the square of a linear binomial, using the
          discriminant test and middle-term verification.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pst-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are perfect square trinomials?
        </h2>
        <p className="mt-3">
          A perfect square trinomial is a quadratic that equals (u ± v)². The
          first and last terms are squares, and the middle term is twice the
          product of their square roots (with a plus or minus sign).
        </p>
        <div className={`mt-4 ${amberClass}`}>
          a² + 2ab + b² = (a + b)²
        </div>
        <div className={`mt-2 ${amberClass}`}>
          a² − 2ab + b² = (a − b)²
        </div>
        <div className={`mt-3 ${formulaClass}`}>x² + 4x + 4</div>
        <div className={`mt-2 ${formulaClass}`}>4x² + 12x + 9</div>
      </section>

      <section id="pst-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Perfect square trinomial formula
        </h2>
        <p className="mt-3">
          For ax² + bx + c over the reals, require a &gt; 0 and D = b² − 4ac =
          0. Equivalently, when a and c are nonnegative, b = ±2√(ac).
        </p>
        <div className={`mt-4 ${amberClass}`}>D = b² − 4ac = 0</div>
        <p className={`mt-4 ${calloutClass}`}>
          D = 0 means a repeated root; with a &gt; 0 the quadratic is a square
          of a real linear binomial.
        </p>
      </section>

      <section id="pst-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this perfect square trinomial calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter coefficient a of x².</li>
          <li>Enter coefficient b of x.</li>
          <li>Enter constant c.</li>
          <li>Read the automatic discriminant and verification.</li>
          <li>If it is a perfect square, use the shown binomial square.</li>
        </ol>
      </section>

      <section id="pst-factor" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I factor perfect square trinomials?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Confirm the expression is quadratic (a ≠ 0).</li>
          <li>Check a &gt; 0 and D = 0 (or b = ±2√(ac)).</li>
          <li>Take √a and |b|/(2√a).</li>
          <li>Write (√a x ± |v|)² with the correct middle sign.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          x² + 8x + 16 = (x + 4)²
        </div>
        <div className={`mt-2 ${formulaClass}`}>
          4x² + 12x + 9 = (2x + 3)²
        </div>
      </section>

      <section id="pst-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Worked examples
        </h2>
        <p className="mt-3 font-medium">Example 1 — Positive middle</p>
        <div className={`mt-2 ${formulaClass}`}>
          x² + 4x + 4 → (x + 2)²
        </div>
        <p className="mt-4 font-medium">Example 2 — Negative middle</p>
        <div className={`mt-2 ${formulaClass}`}>
          x² − 6x + 9 → (x − 3)²
        </div>
        <p className="mt-4 font-medium">Example 3 — a &gt; 1</p>
        <div className={`mt-2 ${formulaClass}`}>
          4x² + 12x + 9 → (2x + 3)²
        </div>
        <p className="mt-4 font-medium">Example 4 — Negative leading</p>
        <p className="mt-2 text-sm text-muted-foreground">
          −x² + 4x − 4 cannot be a square of a real linear binomial.
        </p>
        <p className="mt-4 font-medium">Example 5 — Not perfect</p>
        <div className={`mt-2 ${formulaClass}`}>
          x² + 2x + 2 · D = −4 ≠ 0
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pst-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PST_FAQS]} />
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
              href="/tools/factoring-trinomials-calculator"
            >
              Factoring Trinomials Calculator
            </Link>
          </li>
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
              href="/tools/foil-calculator"
            >
              FOIL Calculator
            </Link>
          </li>
          <li>
            <Link
              className="text-primary underline-offset-2 hover:underline"
              href="/tools/discriminant-calculator"
            >
              Discriminant Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
