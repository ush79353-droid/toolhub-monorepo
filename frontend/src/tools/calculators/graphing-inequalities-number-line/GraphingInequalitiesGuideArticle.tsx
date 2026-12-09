import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { GI_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function GraphingInequalitiesGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="gi-linear" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Linear inequalities
        </h2>
        <p className="mt-3">
          Linear inequalities compare expressions with &lt;, &gt;, ≤, or ≥.
          Solution sets are typically infinite rays or intervals on the real
          line.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          &lt; · &gt; · ≤ · ≥
        </div>
      </section>

      <section id="gi-graph" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to graph inequalities
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Find the boundary value.</li>
          <li>Open circle for &lt; or &gt;; closed for ≤ or ≥.</li>
          <li>Shade left, right, or between as required.</li>
          <li>Write interval and set-builder notation.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>
          Example: x &lt; 4 → open at 4, shade left → (−∞, 4).
        </p>
      </section>

      <section id="gi-interval" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Creating interval and inequality graphs
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>x &lt; 3 → (−∞, 3)</li>
          <li>x ≤ 3 → (−∞, 3]</li>
          <li>x &gt; 3 → (3, ∞)</li>
          <li>x ≥ 3 → [3, ∞)</li>
          <li>−2 &lt; x &lt; 5 → (−2, 5)</li>
          <li>−2 ≤ x ≤ 5 → [−2, 5]</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Infinity always uses parentheses.
        </p>
      </section>

      <section id="gi-compound" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Compound inequalities
        </h2>
        <p className="mt-3">
          AND (between): −2 &lt; x ≤ 5 → (−2, 5]. OR: x &lt; −2 or x &gt; 5 →
          (−∞, −2) ∪ (5, ∞).
        </p>
      </section>

      <section id="gi-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples using the calculator
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>x &lt; 5 → (−∞, 5)</li>
          <li>x ≥ −3 → [−3, ∞)</li>
          <li>2 &lt; x &lt; 7 → (2, 7)</li>
          <li>−4 ≤ x ≤ 3 → [−4, 3]</li>
          <li>x &lt; −2 or x &gt; 4 → (−∞, −2) ∪ (4, ∞)</li>
          <li>−3x ≤ 12 → x ≥ −4 → [−4, ∞)</li>
        </ul>
      </section>

      <section id="gi-read" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding number-line graphs
        </h2>
        <p className="mt-3">
          Hollow circles exclude; filled include. Shaded bands are solutions.
          Arrows hint unbounded rays. Multiple shades appear for OR unions.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="gi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...GI_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/elimination-method-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Elimination Method Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/foil-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              FOIL Calculator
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
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
