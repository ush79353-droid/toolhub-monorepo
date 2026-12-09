import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DI_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DiscriminantGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="di-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the discriminant? — Discriminant math
        </h2>
        <p className="mt-3">
          The discriminant of ax² + bx + c = 0 is D = b² − 4ac. It classifies
          roots without fully solving when you only need their nature.
        </p>
        <div className={`mt-4 ${formulaClass}`}>D = b² − 4ac</div>
        <p className={`mt-4 ${calloutClass}`}>
          D &gt; 0 → two distinct reals · D = 0 → repeated real · D &lt; 0 →
          complex conjugates.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="di-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Discriminant formula
        </h2>
        <p className="mt-3">
          Example: 2x² + 5x + 2 = 0 → D = 25 − 16 = 9 → two distinct real roots.
        </p>
      </section>

      <section id="di-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find the discriminant?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Read a, b, c.</li>
          <li>Compute b² and 4ac.</li>
          <li>Subtract: D = b² − 4ac.</li>
          <li>Interpret the sign of D.</li>
        </ol>
      </section>

      <section id="di-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Properties of the discriminant
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>D &gt; 0: two x-intercepts.</li>
          <li>D = 0: vertex on the x-axis.</li>
          <li>D &lt; 0: no real x-intercepts.</li>
        </ul>
      </section>

      <section id="di-quad" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Discriminant of a quadratic equation
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          x = (−b ± √D) / (2a)
        </div>
      </section>

      <section id="di-higher" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Discriminant of higher-degree polynomials
        </h2>
        <p className="mt-3">
          Higher-degree polynomials also have discriminants that detect repeated
          roots, but those formulas are not b² − 4ac. This tool focuses on
          quadratics.
        </p>
      </section>

      <section id="di-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Discriminant examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>x² − 5x + 6 = 0 → D = 1 → roots 2, 3</li>
          <li>x² − 4x + 4 = 0 → D = 0 → root 2</li>
          <li>x² + 2x + 5 = 0 → D = −16 → −1 ± 2i</li>
        </ul>
      </section>

      <section id="di-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this discriminant calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Pick Discriminant, Roots, Vertex, or Axis.</li>
          <li>Enter a, b, c (a ≠ 0).</li>
          <li>Read D, classification, and mode-specific results.</li>
        </ol>
      </section>

      <section id="di-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DI_FAQS]} />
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
              href="/tools/complex-number-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Complex Number Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
