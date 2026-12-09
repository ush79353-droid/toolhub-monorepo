import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { GQI_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function GraphingQuadraticInequalitiesGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="gqi-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are quadratic inequalities?
        </h2>
        <p className="mt-3">
          A quadratic inequality compares ax² + bx + c with zero using &lt;,
          &gt;, ≤, or ≥. The graph is a parabola; solutions are the x-intervals
          where the curve sits above or below the axis.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          ax² + bx + c &gt; 0 · ≥ 0 · &lt; 0 · ≤ 0
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          a &gt; 0 opens up; a &lt; 0 opens down. Roots split the line into
          intervals whose signs you test.
        </p>
      </section>

      <section id="gqi-graph" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I solve quadratic inequalities by graphing?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Identify a, b, c and the inequality operator.</li>
          <li>Find x-intercepts from Δ = b² − 4ac.</li>
          <li>Note whether the parabola opens up or down.</li>
          <li>Shade where the curve is above/below the x-axis as needed.</li>
          <li>Include roots only for ≤ or ≥.</li>
        </ol>
        <p className="mt-3">
          Example: x² − 4x + 3 &gt; 0 → (x − 1)(x − 3) &gt; 0 → (−∞, 1) ∪ (3, ∞).
        </p>
      </section>

      <section id="gqi-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this graphing quadratic inequalities calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter coefficients a, b, and c (a ≠ 0).</li>
          <li>Choose &gt;, ≥, &lt;, or ≤.</li>
          <li>Read the live parabola, roots, vertex, and interval notation.</li>
          <li>Expand the step-by-step panel for the discriminant walkthrough.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="gqi-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of graphing quadratic inequalities
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>−x² + 4 &gt; 0 → (−2, 2)</li>
          <li>x² − 2x − 3 ≤ 0 → [−1, 3]</li>
          <li>x² − 6x + 8 &gt; 0 → (−∞, 2) ∪ (4, ∞)</li>
          <li>x² − 4x + 4 ≥ 0 → (−∞, ∞)</li>
          <li>x² + 4 &lt; 0 → ∅</li>
        </ul>
      </section>

      <section id="gqi-read" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Graphical interpretations
        </h2>
        <p className="mt-3">
          The red curve is y = ax² + bx + c. Teal bands on the x-axis mark
          solution intervals. Open/closed markers show whether roots are
          excluded or included. The amber point is the vertex (−b/(2a), f).
        </p>
      </section>

      <section id="gqi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GQI_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/discriminant-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Discriminant Calculator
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
              href="/tools/graphing-inequalities-on-a-number-line-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Graphing Inequalities on a Number Line Calculator
            </Link>
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>
    </div>
  );
}
