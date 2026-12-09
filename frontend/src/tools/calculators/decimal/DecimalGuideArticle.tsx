import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DEC_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DecimalGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dec-add" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Adding decimal calculator
        </h2>
        <p className="mt-3">
          Align decimal points, pad with zeros if needed, then add from right to
          left.
        </p>
        <div className={`mt-4 ${formulaClass}`}>12.45 + 3.25 = 15.70</div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dec-sub" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Subtracting decimals calculator
        </h2>
        <div className={`mt-4 ${formulaClass}`}>15.75 − 4.25 = 11.50</div>
      </section>

      <section id="dec-mul" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Multiplying decimals calculator
        </h2>
        <p className="mt-3">
          Multiply as integers, count total decimal places, then place the
          point.
        </p>
        <div className={`mt-4 ${formulaClass}`}>2.5 × 1.2 = 3.00</div>
      </section>

      <section id="dec-div" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Dividing decimals calculator
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          12.5 ÷ 2.5 = 5 · 1 ÷ 3 ≈ 0.333…
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Repeating quotients are shown to your chosen precision.
        </p>
      </section>

      <section id="dec-exp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Decimal exponent calculator
        </h2>
        <div className={`mt-4 ${formulaClass}`}>1.5² = 1.5 × 1.5 = 2.25</div>
      </section>

      <section id="dec-sqrt" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Square root of decimals
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          √0.25 = 0.5 · √0.81 = 0.9 · √2.25 = 1.5
        </div>
      </section>

      <section id="dec-sq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Squared root of decimals
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          0.5² = 0.25 · 1.2² = 1.44 · 2.5² = 6.25
        </div>
      </section>

      <section id="dec-log" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Logarithms with decimals
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          log₁₀(0.1) = −1 · log₁₀(0.01) = −2
        </div>
      </section>

      <section id="dec-round" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to round decimals
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          12.567 ≈ 12.57 · 8.346 ≈ 8.35 (2 d.p.)
        </div>
      </section>

      <section id="dec-place" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Decimal place value
        </h2>
        <p className="mt-3">
          Tenths, hundredths, thousandths, and finer places sit to the right of
          the decimal point.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          45.6789 → 6 tenths, 7 hundredths, 8 thousandths, 9 ten-thousandths
        </div>
      </section>

      <section id="dec-using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the decimal calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Choose an operation or conversion mode.</li>
          <li>Enter the decimal value(s).</li>
          <li>Set precision for round / divide when needed.</li>
          <li>Review the result and step-by-step explanation.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="dec-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DEC_FAQS]} />
        </div>
      </section>
    </div>
  );
}
