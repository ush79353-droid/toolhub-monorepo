import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DT_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DivisibilityTestGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dt-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is divisibility?
        </h2>
        <p className="mt-3">
          An integer n is divisible by a nonzero integer d when dividing leaves
          no remainder: n = d × k for some integer k.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          n divisible by d ⟺ n mod d = 0 (d ≠ 0)
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Example: 120 ÷ 3 = 40 (divisible). 125 mod 3 = 2 (not divisible).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dt-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this divisibility test calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Enter an integer (negatives and large values allowed).</li>
          <li>Choose Single, Multiple, or Custom divisor mode.</li>
          <li>Select or enter the divisor(s) — never zero.</li>
          <li>Read the result, remainder, and step-by-step rule.</li>
        </ol>
      </section>

      <section id="dt-rules" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Common divisibility rules
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          2: last digit even · 3: digit sum ÷3 · 4: last 2 digits ÷4
          <br />
          5: ends in 0 or 5 · 6: both 2 and 3 · 7: double last, subtract
          <br />
          8: last 3 digits ÷8 · 9: digit sum ÷9 · 10: ends in 0
          <br />
          11: alternating digit difference · 12: both 3 and 4
          <br />
          13: last×4 + rest · 15: both 3 and 5 · 16: last 4 digits ÷16
          <br />
          18: both 2 and 9 · 20 / 25 / 50 / 100: last-two-digit patterns
        </div>
        <p className="mt-3">
          Composite tests (6, 12, 15, 18, …) combine coprime factor tests from
          the divisor&apos;s factorization.
        </p>
      </section>

      <section id="dt-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          144 ÷ 12 = 12 → yes · 225 → 2+2+5 = 9 → ÷9 yes
          <br />
          1234 ends in 4 → not ÷5 · 360 ÷ 8 = 45 → yes
          <br />
          121 → (1+1)−2 = 0 → ÷11 · 286 → 28+4×6 = 52 → ÷13
        </div>
      </section>

      <section id="dt-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Applications
        </h2>
        <p className="mt-3">
          Use divisibility tests to reduce fractions, spot factors, check
          arithmetic, and connect primes to composite rules (e.g. 60 =
          2²×3×5).
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="dt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DT_FAQS]} />
        </div>
      </section>
    </div>
  );
}
