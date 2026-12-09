import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { IIN_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function InequalityToIntervalGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="iin-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is interval notation?
        </h2>
        <p className="mt-3">
          Interval notation writes a continuous set of reals with endpoints and
          ( ) or [ ]. Parentheses exclude; brackets include. Infinity always
          uses parentheses.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (a,b) · [a,b] · (a,b] · [a,b) · (−∞,a] · [a,∞)
        </div>
      </section>

      <section id="iin-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are the types of inequalities?
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Strict: x &lt; 5, x &gt; 3</li>
          <li>Non-strict: x ≤ 5, x ≥ 3</li>
          <li>Compound AND: 2 &lt; x &lt; 8</li>
          <li>Compound OR: x &lt; −2 or x &gt; 3</li>
        </ul>
      </section>

      <section id="iin-write" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to write inequalities in interval notation
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Identify lower and upper bounds.</li>
          <li>Choose ( ) or [ ] from endpoint inclusion.</li>
          <li>Use ±∞ when unbounded.</li>
          <li>Join disjoint pieces with ∪.</li>
        </ol>
        <div className={`mt-4 ${calloutClass}`}>
          x &lt; 5 → (−∞, 5) · 2 &lt; x ≤ 8 → (2, 8] · x &lt; −2 or x &gt; 3 →
          (−∞, −2) ∪ (3, ∞)
        </div>
      </section>

      <section id="iin-read" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to interpret interval notation
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>(2, 8) → 2 &lt; x &lt; 8</li>
          <li>[2, 8] → 2 ≤ x ≤ 8</li>
          <li>(−∞, 5] → x ≤ 5</li>
          <li>(3, ∞) → x &gt; 3</li>
        </ul>
      </section>

      <section id="iin-compound" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Compound inequalities and interval notation
        </h2>
        <p className="mt-3">
          AND requires both sides at once (one interval). OR is a union of
          separate rays. Mixed endpoints give (a,b], [a,b), (a,b), or [a,b].
        </p>
      </section>

      <section id="iin-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Inequality to interval notation examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>x &lt; 7 → (−∞, 7)</li>
          <li>x ≥ −3 → [−3, ∞)</li>
          <li>−4 &lt; x ≤ 6 → (−4, 6]</li>
          <li>−5 ≤ x &lt; 2 → [−5, 2)</li>
          <li>x &lt; −2 or x &gt; 4 → (−∞, −2) ∪ (4, ∞)</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="iin-symbols" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Common interval notation symbols
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>( ) excluded endpoints</li>
          <li>[ ] included endpoints</li>
          <li>∞ / −∞ unbounded ends (always open)</li>
          <li>∪ union · ∅ empty set</li>
        </ul>
      </section>

      <section id="iin-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...IIN_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/graphing-inequalities-on-a-number-line-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Graphing Inequalities on a Number Line Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/graphing-quadratic-inequalities-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Graphing Quadratic Inequalities Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>
    </div>
  );
}
