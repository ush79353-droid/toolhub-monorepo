import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FT_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function FactoringTrinomialsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ft-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a quadratic trinomial?
        </h2>
        <p className="mt-3">
          A quadratic trinomial has three terms with degree 2. The standard form
          is ax² + bx + c (a ≠ 0). Factoring helps solve ax² + bx + c = 0 when
          rational roots exist.
        </p>
        <div className={`mt-4 ${formulaClass}`}>ax² + bx + c</div>
        <p className="mt-3 text-sm text-muted-foreground">
          Examples: x² + 5x + 6 · 2x² + 7x + 3 · x² − 4x − 12
        </p>
      </section>

      <section id="ft-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to factor quadratics with this factoring trinomials calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter a, b, and c.</li>
          <li>Keep Automatic method, or pick inspection / AC / grouping / perfect square.</li>
          <li>Read the factored form, verification, and steps.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>{MODEL_NOTE}</p>
      </section>

      <section id="ft-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to factor trinomials
        </h2>
        <p className="mt-3">
          For x² + bx + c, find m, n with m + n = b and m·n = c → (x + m)(x + n).
          Example: x² + 5x + 6 = (x + 2)(x + 3). When a ≠ 1, use the AC method.
        </p>
      </section>

      <section id="ft-steps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Factoring trinomials steps
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Identify a, b, c.</li>
          <li>Compute ac.</li>
          <li>Find m, n with product ac and sum b.</li>
          <li>Split bx → mx + nx.</li>
          <li>Group and factor.</li>
          <li>Extract the common binomial.</li>
          <li>Expand to verify.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>
          If no integer pair exists, the trinomial may not factor over the
          integers — check the discriminant.
        </p>
      </section>

      <section id="ft-grouping" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Factoring trinomials by grouping tips
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Keep signs consistent when splitting the middle term.</li>
          <li>Verify m + n = b and m·n = ac before grouping.</li>
          <li>Watch for a common GCF first (e.g. 2x² + 10x + 12).</li>
        </ul>
      </section>

      <section id="ft-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Factoring trinomials examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>x² + 8x + 15 → (x + 3)(x + 5)</li>
          <li>2x² + 7x + 3 → (2x + 1)(x + 3)</li>
          <li>x² + x − 12 → (x + 4)(x − 3)</li>
          <li>x² + 10x + 25 → (x + 5)²</li>
          <li>x² − 7x + 12 → (x − 3)(x − 4)</li>
          <li>x² + x + 1 → not factorable over the rationals (D = −3)</li>
        </ul>
      </section>

      <section id="ft-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FT_FAQS]} />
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
              href="/tools/discriminant-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Discriminant Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/diamond-problem-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Diamond Problem Calculator
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
