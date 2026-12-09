import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { XM_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function CrossMultiplicationGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="xm-solve-x" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Solving for x with fractions
        </h2>
        <p className="mt-3">
          Cross multiplication turns a proportion into a simple equation for the
          unknown.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          2/5 = x/15 → 2×15 = 5x → x = 6
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="xm-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to cross multiply fractions
        </h2>
        <p className="mt-3">
          For A/B = C/D, multiply diagonally: A×D and B×C. Equivalent fractions
          have equal cross products.
        </p>
        <div className={`mt-4 ${formulaClass}`}>A×D = B×C</div>
        <p className={`mt-4 ${calloutClass}`}>
          Think of an X across the two fractions — those diagonal products must
          match when the fractions are equal.
        </p>
      </section>

      <section id="xm-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Cross multiplication formula
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          a/b = c/d → ad = bc
          <br />
          a = bc/d · b = ad/c · c = ad/b · d = bc/a
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Denominators and divisors must be nonzero.
        </p>
      </section>

      <section id="xm-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example: using the cross multiplication calculator
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          3/4 = x/20 → x = 15
          <br />
          2/3 = x/12 → x = 8 · 4/5 = 12/x → x = 15
          <br />
          x/3 = 8/12 → x = 2
        </div>
      </section>

      <section id="xm-daily" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Cross multiplication in daily mathematics
        </h2>
        <p className="mt-3">
          Ratios, recipes, unit conversions, scale drawings, percentages,
          distance/speed problems, and comparing fractions all use proportions.
        </p>
      </section>

      <section id="xm-mistakes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Common mistakes in cross multiplication
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Multiplying numerators together instead of diagonally.</li>
          <li>Multiplying denominators together.</li>
          <li>Forgetting to isolate the unknown.</li>
          <li>Ignoring zero denominators.</li>
          <li>Mishandling negatives; skipping verification.</li>
        </ul>
      </section>

      <section id="xm-using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this cross multiplication calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Choose solve / compare / equivalent mode.</li>
          <li>Enter A, B, C, D (leave the unknown blank in solve modes).</li>
          <li>Review the answer, cross products, and steps.</li>
          <li>Confirm verification when solving a proportion.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="xm-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...XM_FAQS]} />
        </div>
      </section>
    </div>
  );
}
