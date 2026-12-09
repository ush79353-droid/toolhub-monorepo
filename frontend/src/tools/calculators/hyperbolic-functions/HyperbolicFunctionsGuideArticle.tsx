import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { HYP_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function HyperbolicFunctionsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="hyp-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are hyperbolic functions?
        </h2>
        <p className="mt-3">
          Hyperbolic functions are exponential-based analogs of sine and cosine
          tied to the unit hyperbola x² − y² = 1. A hyperbolic angle parametrizes
          points (cosh t, sinh t) on that curve.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          sinh(x) = (eˣ − e⁻ˣ)/2 · cosh(x) = (eˣ + e⁻ˣ)/2 · tanh = sinh/cosh
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          They appear in catenaries, rapidity in special relativity, and many
          engineering models.
        </p>
      </section>

      <section id="hyp-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate sinh, cosh, and tanh
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Compute eˣ and e⁻ˣ.</li>
          <li>Form sinh and cosh from their sum/difference over 2.</li>
          <li>Divide for tanh; take reciprocals for sech and csch; swap for coth.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          coth = cosh/sinh · sech = 1/cosh · csch = 1/sinh
        </div>
      </section>

      <section id="hyp-inv" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Inverse hyperbolic functions
        </h2>
        <p className="mt-3">
          Inverses undo the primary maps on restricted domains: acosh needs
          x ≥ 1, atanh needs |x| &lt; 1, acoth needs |x| &gt; 1, asech needs
          0 &lt; x ≤ 1, and acsch needs x ≠ 0.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          asinh(x) = ln(x + √(x²+1)) · atanh(x) = ½ ln((1+x)/(1−x))
        </div>
      </section>

      <section id="hyp-id" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Important hyperbolic identities
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>cosh²(x) − sinh²(x) = 1</li>
          <li>1 − tanh²(x) = sech²(x)</li>
          <li>coth²(x) − 1 = csch²(x)</li>
          <li>sinh(−x) = −sinh(x), cosh(−x) = cosh(x)</li>
        </ul>
      </section>

      <section id="hyp-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Properties of hyperbolic functions
        </h2>
        <p className="mt-3">
          Odd: sinh, tanh, coth, csch. Even: cosh, sech. Domain: all reals for
          sinh/cosh/tanh/sech; x ≠ 0 for coth/csch. Ranges: cosh ≥ 1, tanh ∈
          (−1,1), sech ∈ (0,1].
        </p>
      </section>

      <section id="hyp-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this Hyperbolic Functions Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter x (decimals or fractions).</li>
          <li>Choose hyperbolic or inverse mode.</li>
          <li>Set decimal precision (default 6).</li>
          <li>Read all six results; expand steps for substitutions.</li>
          <li>Pick a primary curve to graph; the red point marks your x.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="hyp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...HYP_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/complex-number-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Complex Number Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/error-function-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Error Function Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/gamma-function-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Gamma Function Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>
    </div>
  );
}
