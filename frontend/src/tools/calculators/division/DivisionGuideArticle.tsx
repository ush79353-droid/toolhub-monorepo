import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DIV_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DivisionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="div-long" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Long division with remainders
        </h2>
        <p className="mt-3">
          Division splits a dividend A by a divisor B into a quotient Q and
          remainder R:
        </p>
        <div className={`mt-4 ${formulaClass}`}>A = B×Q + R</div>
        <p className={`mt-4 ${calloutClass}`}>
          Example: 17 ÷ 5 → Q = 3, R = 2 because 17 = 5×3 + 2. As a decimal,
          17 ÷ 5 = 3.4.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="div-decimals" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to do long division with decimals
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Move the divisor’s decimal until B is whole.</li>
          <li>Move the dividend’s decimal the same number of places.</li>
          <li>Divide as whole numbers.</li>
          <li>Place the decimal in the quotient accordingly.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          12.6 ÷ 0.3 → ×10 → 126 ÷ 3 = 42
        </div>
      </section>

      <section id="div-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Long division example with steps
        </h2>
        <p className="mt-3">
          For 65321 ÷ 31 the calculator builds quotient digits until remainder
          &lt; 31. Exact check: 31 × 2107 = 65317, remainder 4.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          65321 ÷ 31 = 2107 rem 4
          <br />
          65321 = 31×2107 + 4
        </div>
      </section>

      <section id="div-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the division calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Enter dividend A and divisor B (B ≠ 0).</li>
          <li>Choose standard, integer, long, or decimal mode.</li>
          <li>Set decimal places when needed.</li>
          <li>Read C, Q, and R; expand steps or the long-division board.</li>
        </ol>
      </section>

      <section id="div-qr" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding quotient and remainder
        </h2>
        <p className="mt-3">
          Exact division has R = 0. Integer division keeps a whole Q and
          remainder. Decimal division shows a (possibly rounded) quotient
          instead of R.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          100÷5=20 · 10÷4=2.5 · 23÷4 → Q=5, R=3
        </div>
      </section>

      <section id="div-signs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Division of negative numbers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          −24÷6=−4 · 24÷(−6)=−4 · (−36)÷(−9)=4 · 0÷8=0
        </div>
      </section>

      <section id="div-zero" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Division by zero
        </h2>
        <p className="mt-3">
          A nonzero number divided by zero is undefined. Zero divided by a
          nonzero divisor is zero.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="div-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DIV_FAQS]} />
        </div>
      </section>
    </div>
  );
}
