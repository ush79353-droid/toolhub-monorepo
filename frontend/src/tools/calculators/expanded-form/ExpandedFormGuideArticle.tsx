import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { EX_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function ExpandedFormGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ex-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the expanded form?
        </h2>
        <p className="mt-3">
          Expanded form writes a number as a sum of digit × place-value terms.
          It makes the base-ten structure visible: hundreds, tens, ones, tenths,
          and so on.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          352 = 300 + 50 + 2 · 7,421 = 7000 + 400 + 20 + 1
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Zero digits are placeholders — omit them from the sum, keep them in
          the place-value table.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ex-whole" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to write numbers in expanded form
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>List each digit.</li>
          <li>Name its place (ones, tens, hundreds, …).</li>
          <li>Multiply digit × place value.</li>
          <li>Add the nonzero values and check the total.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          47 = 40 + 7 · 583 = 500 + 80 + 3 · 50307 = 50000 + 300 + 7
        </div>
      </section>

      <section id="ex-decimals" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to write decimals in expanded form
        </h2>
        <p className="mt-3">
          Digits after the decimal use tenths (10⁻¹), hundredths (10⁻²),
          thousandths (10⁻³), and smaller places.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          3.45 = 3 + 0.4 + 0.05 · 6.205 = 6 + 0.2 + 0.005
          <br />
          0.034 = 0.03 + 0.004 · 45.672 = 40 + 5 + 0.6 + 0.07 + 0.002
        </div>
      </section>

      <section id="ex-exp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Expanded form with exponents
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          6245 = 6×10³ + 2×10² + 4×10¹ + 5×10⁰
          <br />
          45.672 = 4×10¹ + 5×10⁰ + 6×10⁻¹ + 7×10⁻² + 2×10⁻³
        </div>
      </section>

      <section id="ex-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          More examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          4629 = 4000 + 600 + 20 + 9
          <br />
          125634 = 100000 + 20000 + 5000 + 600 + 30 + 4
          <br />
          8.46 = 8 + 0.4 + 0.06 · 0.75 = 0.7 + 0.05 · 1000 = 1000
        </div>
      </section>

      <section id="ex-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using the expanded form calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Choose whole or decimal number type.</li>
          <li>Enter the number (commas optional).</li>
          <li>Read the sum, multiplication, and exponential forms.</li>
          <li>Inspect the place-value table and steps; confirm verification.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ex-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...EX_FAQS]} />
        </div>
      </section>
    </div>
  );
}
