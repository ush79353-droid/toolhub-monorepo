import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CN_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function CompatibleNumbersGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="cn-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are compatible numbers?
        </h2>
        <p className="mt-3">
          Compatible numbers are nearby values that work well together for mental
          math and estimation. They are usually convenient multiples of 5, 10,
          25, 50, or 100.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          48 + 32 ≈ 50 + 30 · 49 × 21 ≈ 50 × 20
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          An estimate is not always exact — compare with the precise result.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cn-add" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Compatible numbers for addition
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          48 + 32 → 50 + 30 = 80 (exact 80)
          <br />
          197 + 304 → 200 + 300 = 500 (exact 501)
          <br />
          68 + 29 → 70 + 30 = 100 (exact 97)
        </div>
      </section>

      <section id="cn-sub" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Compatible numbers for subtraction
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          97 − 48 ≈ 100 − 50 = 50
          <br />
          203 − 98 ≈ 200 − 100 = 100
          <br />
          81 − 39 ≈ 80 − 40 = 40
        </div>
      </section>

      <section id="cn-mul" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Compatible numbers for multiplication
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          49 × 21 ≈ 50 × 20 = 1000
          <br />
          98 × 11 ≈ 100 × 10 = 1000
          <br />
          19 × 31 ≈ 20 × 30 = 600
        </div>
      </section>

      <section id="cn-div" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Compatible numbers for division
        </h2>
        <p className="mt-3">
          Often keep a simple divisor and adjust the dividend to a nearby
          multiple. Approximate division differs from an equivalent quotient.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          198 ÷ 9 ≈ 180 ÷ 9 = 20
          <br />
          403 ÷ 8 ≈ 400 ÷ 8 = 50
          <br />
          598 ÷ 6 ≈ 600 ÷ 6 = 100
        </div>
      </section>

      <section id="cn-using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using our compatible numbers calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Select +, −, ×, or ÷.</li>
          <li>Enter both numbers.</li>
          <li>Review the suggested compatible pair and estimate.</li>
          <li>Compare with the exact result and the difference.</li>
        </ol>
      </section>

      <section id="cn-benefits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Benefits of compatible numbers
        </h2>
        <p className="mt-3">
          Faster mental calculations, stronger number sense, everyday estimates,
          and a quick check that an exact answer looks reasonable.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="cn-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CN_FAQS]} />
        </div>
      </section>
    </div>
  );
}
