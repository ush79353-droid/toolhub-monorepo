import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { AP_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function AssociativePropertyGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ap-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Associative property definition – what is associative property?
        </h2>
        <p className="mt-3">
          An operation ∘ is associative when grouping does not change the
          result: (a ∘ b) ∘ c = a ∘ (b ∘ c). Parentheses change grouping, not
          order.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (a + b) + c = a + (b + c)
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          (a × b) × c = a × (b × c)
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ap-when" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          When can we use the associative property in math?
        </h2>
        <p className="mt-3">
          Use regrouping when adding or multiplying several numbers, simplifying
          long expressions, doing mental math, or writing algebra. It applies to
          addition and multiplication — not generally to subtraction or
          division.
        </p>
      </section>

      <section id="ap-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Associative property of addition and multiplication: examples
        </h2>
        <p className="mt-3 font-medium">Addition</p>
        <div className={`mt-2 ${formulaClass}`}>
          (12 + 8) + 10 = 30 · 12 + (8 + 10) = 30
        </div>
        <p className="mt-4 font-medium">Multiplication</p>
        <div className={`mt-2 ${formulaClass}`}>
          (4 × 5) × 2 = 40 · 4 × (5 × 2) = 40
        </div>
      </section>

      <section id="ap-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using the associative property calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Select addition or multiplication.</li>
          <li>Enter a, b, and c.</li>
          <li>Compare LHS and RHS results.</li>
          <li>Expand the step-by-step solution.</li>
        </ol>
      </section>

      <section id="ap-vs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Associative property vs. commutative property
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">Property</th>
                <th className="py-2 pr-3 font-medium">What changes?</th>
                <th className="py-2 font-medium">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60">
                <td className="py-1.5 pr-3">Associative</td>
                <td className="py-1.5 pr-3">Grouping</td>
                <td className="py-1.5">(2+3)+4 = 2+(3+4)</td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-1.5 pr-3">Commutative</td>
                <td className="py-1.5 pr-3">Order</td>
                <td className="py-1.5">2 + 3 = 3 + 2</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Try the{' '}
          <Link
            href="/tools/addition-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Addition Calculator
          </Link>{' '}
          for two-number sums.
        </p>
      </section>

      <section id="ap-not" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Is subtraction associative? What about division?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (10 − 5) − 2 = 3 · 10 − (5 − 2) = 7 · 3 ≠ 7
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          (24 ÷ 6) ÷ 2 = 2 · 24 ÷ (6 ÷ 2) = 8 · 2 ≠ 8
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ap-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...AP_FAQS]} />
        </div>
      </section>
    </div>
  );
}
