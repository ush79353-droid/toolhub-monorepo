import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { AC_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function AbsoluteChangeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ac-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is an absolute change?
        </h2>
        <p className="mt-3">
          Absolute change is the signed numerical difference between two
          numbers. Use it whenever you need the exact change from an initial
          value to a final value — costs, measurements, business figures, or
          observations.
        </p>
        <div className={`mt-4 ${formulaClass}`}>X = b − a</div>
        <p className="mt-3">
          X is absolute change, a is the initial value, and b is the final
          value. Positive X means increase; negative X means decrease; zero
          means no change.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          Percentage change scales the same difference by the starting value.
          For relative change, try the{' '}
          <Link
            href="/tools/percentage-change-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percentage Change Calculator
          </Link>
          .
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ac-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find the absolute change
        </h2>
        <div className={`mt-4 ${formulaClass}`}>X = b − a</div>
        <ol className="mt-4 list-decimal space-y-1.5 pl-5">
          <li>Determine the initial value a.</li>
          <li>Pick the final value b.</li>
          <li>Subtract: X = b − a.</li>
        </ol>
        <p className="mt-3">Example: a = 200, b = 275</p>
        <div className={`mt-3 ${formulaClass}`}>X = 275 − 200 = 75</div>
        <p className="mt-3">The value increased by 75 units.</p>
      </section>

      <section id="ac-practice" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Absolute change formula in practice
        </h2>
        <p className="mt-3">
          Absolute change appears in economics, statistics, finance, science,
          and everyday comparisons. Example: value grows from $5,000 to $5,500.
        </p>
        <div className={`mt-4 ${formulaClass}`}>X = 5500 − 5000 = 500</div>
        <p className="mt-3">
          The absolute change is $500. The same subtraction identifies exact
          price or measurement differences between two observations.
        </p>
      </section>

      <section id="ac-negative" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Can absolute change be negative?
        </h2>
        <p className="mt-3">
          Yes. Absolute change can be negative. Example: a = 100, b = 80.
        </p>
        <div className={`mt-4 ${formulaClass}`}>X = 80 − 100 = −20</div>
        <p className="mt-3">
          The negative result means a decrease of 20. “Absolute” here does not
          force a non-negative output. The signed change is X = b − a; the
          non-negative magnitude is |X| = |b − a|.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          b &gt; a ⇒ X &gt; 0 · b &lt; a ⇒ X &lt; 0 · b = a ⇒ X = 0
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ac-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...AC_FAQS]} />
        </div>
      </section>
    </div>
  );
}
