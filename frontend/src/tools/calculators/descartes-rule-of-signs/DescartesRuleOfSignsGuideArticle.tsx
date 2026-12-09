import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DR_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DescartesRuleOfSignsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is Descartes&apos; Rule of Signs?
        </h2>
        <p className="mt-3">
          Descartes&apos; Rule of Signs estimates how many positive and negative
          real roots a real polynomial may have by counting coefficient sign
          changes in P(x) and P(−x).
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          Possible + roots = #sign changes in P(x), or less by 2, 4, …
          <br />
          Possible − roots = #sign changes in P(−x), or less by 2, 4, …
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          The rule lists possibilities, not guaranteed exact counts or root
          values.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dr-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use Descartes&apos; Rule of Signs?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Write P(x) in descending powers.</li>
          <li>Skip zero coefficients and count sign flips in P(x).</li>
          <li>Form P(−x) and count its sign flips.</li>
          <li>List each count and that count minus even positives.</li>
        </ol>
      </section>

      <section id="dr-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this Descartes&apos; Rule of Signs calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose the degree.</li>
          <li>Enter each coefficient (blanks count as 0).</li>
          <li>Read P(x), P(−x), possible ± counts, combinations, and the non-real lower bound.</li>
        </ol>
      </section>

      <section id="dr-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Descartes&apos; Rule of Signs examples
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            x³ − 6x² + 11x − 6 → 3 or 1 positive; 0 negative.
          </li>
          <li>
            x³ + 2x² − 5x − 6 → 1 positive; 2 or 0 negative.
          </li>
          <li>
            x³ − x² + x + 1 → 2 or 0 positive; 1 negative.
          </li>
        </ul>
      </section>

      <section id="dr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DR_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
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
              href="/tools/complex-root-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Complex Root Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/adding-and-subtracting-polynomials-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Adding and Subtracting Polynomials Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
