import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { IV_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function InverseVariationGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="iv-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Inverse variation calculator
        </h2>
        <p className="mt-3">
          Our inverse variation calculator helps you study two variables that
          are inversely proportional. Enter any two of k, x, and y to find the
          third from y = k/x.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          Also compare with direct variation y = kx using the Direct Variation
          Calculator.
        </p>
      </section>

      <section id="iv-eq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Inverse variation equation of two variables
        </h2>
        <p className="mt-3">
          Variables vary inversely when an increase in one produces a
          proportional decrease in the other:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          y ∝ 1/x · y = k/x · xy = k
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          k is the inverse proportionality constant (nonzero for a nontrivial
          hyperbola).
        </p>
      </section>

      <section id="iv-graph" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Graph of inverse variation
        </h2>
        <p className="mt-3">
          y = k/x is a rectangular hyperbola. The axes are asymptotes — the
          curve never crosses x = 0 or (when k ≠ 0) y = 0. Positive k lives in
          Q1 & Q3; negative k in Q2 & Q4.
        </p>
      </section>

      <section id="iv-k" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do you calculate the proportionality constant?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Identify paired x and y.</li>
          <li>Multiply: k = xy.</li>
          <li>Check that other pairs give the same k.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>Example: x = 5, y = 8 → k = 40</div>
      </section>

      <section id="iv-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of inverse variation
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Speed and time for fixed distance: t = d/v</li>
          <li>Gravity (with fixed masses): F ∝ 1/r²</li>
          <li>Coulomb force (fixed charges): F ∝ 1/r²</li>
        </ul>
      </section>

      <section id="iv-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this inverse variation calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter known k, x, and/or y — leave the unknown blank.</li>
          <li>Read the solved value and substitution steps.</li>
          <li>Inspect the hyperbola graph (gap at x = 0).</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="iv-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...IV_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/direct-variation-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Direct Variation Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>
    </div>
  );
}
