import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { ASF_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function AddSubFractionsGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="asf-like" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Adding and subtracting fractions with like denominators
        </h2>
        <p className="mt-3">
          Like fractions share a denominator. Keep that denominator, add or
          subtract the numerators, then simplify.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          a/c + b/c = (a + b)/c · a/c − b/c = (a − b)/c
        </div>
        <div className={`mt-4 ${formulaClass}`}>
          1/6 + 2/6 = 3/6 = 1/2
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Same denominator means you only combine numerators — then reduce.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="asf-unlike" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I add and subtract fractions with unlike denominators?
        </h2>
        <p className="mt-3">
          Different denominators need a common denominator first. Prefer the
          least common denominator (LCD = LCM of the denominators).
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Simplify each fraction if possible.</li>
          <li>Find LCD = LCM of the denominators.</li>
          <li>Rewrite as equivalent fractions.</li>
          <li>Add or subtract numerators.</li>
          <li>Simplify the result.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          a/b + c/d = (ad + bc)/bd · a/b − c/d = (ad − bc)/bd
        </div>
        <div className={`mt-4 ${formulaClass}`}>
          1/4 + 1/6 → LCD 12 → 3/12 + 2/12 = 5/12
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          LCD(a, b) = LCM(a, b). Using the LCD keeps intermediate fractions
          smaller than the product bd when possible.
        </p>
      </section>

      <section id="asf-mixed" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I add and subtract mixed fractions?
        </h2>
        <p className="mt-3">
          Convert mixed numbers to improper fractions, operate, simplify, then
          convert back if useful.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          w n/d = (wd + n)/d
        </div>
        <div className={`mt-4 ${formulaClass}`}>
          1 1/2 + 2 1/3 = 3/2 + 7/3 = 9/6 + 14/6 = 23/6 = 3 5/6
        </div>
      </section>

      <section id="asf-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this adding and subtracting fractions calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose addition or subtraction.</li>
          <li>Select simple or mixed form.</li>
          <li>Enter both fractions.</li>
          <li>Read the simplified result and steps.</li>
          <li>Reload or clear to start again.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>
          Never enter zero as a denominator — division by zero is undefined.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          2/5 + 1/10 = 4/10 + 1/10 = 1/2
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="asf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...ASF_FAQS]} />
        </div>
      </section>
    </div>
  );
}
