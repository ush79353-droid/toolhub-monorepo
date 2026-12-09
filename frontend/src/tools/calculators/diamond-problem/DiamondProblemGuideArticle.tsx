import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DP_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DiamondProblemGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dp-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a diamond problem?
        </h2>
        <p className="mt-3">
          A diamond problem asks for two numbers a and b given their product
          (top) and sum (bottom), or given enough of those four diamond values
          to find the rest.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          Product = a × b · Sum = a + b
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dp-case1" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to do diamond problems? Case 1: Given two factors
        </h2>
        <p className={`mt-4 ${calloutClass}`}>
          a = 13, b = 4 → product 52, sum 17.
        </p>
      </section>

      <section id="dp-case2" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Case 2: Given one factor, and the product or sum
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Known 5 and product 30 → missing 6, sum 11.</li>
          <li>Known 5 and sum 11 → missing 6, product 30.</li>
        </ul>
      </section>

      <section id="dp-case3" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Case 3: Given product and sum, while searching for factors
        </h2>
        <p className="mt-3">
          Product 12 and sum 7 → factors 3 and 4. In general solve
          t² − St + P = 0 with D = S² − 4P.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          t = (S ± √D) / 2 (real when D ≥ 0)
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Examples: 63 &amp; 16 → 9,7 · 12 &amp; −7 → −3,−4 · −12 &amp; 1 →
          4,−3 · 25 &amp; 10 → 5,5 · D&lt;0 → no real pair.
        </p>
      </section>

      <section id="dp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DP_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/completing-the-square-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Completing the Square Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cubic-equation-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Cubic Equation Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/descartes-rule-of-signs-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Descartes&apos; Rule of Signs Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
