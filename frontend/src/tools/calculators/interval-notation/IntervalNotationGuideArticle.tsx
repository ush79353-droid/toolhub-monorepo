import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { INC_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function IntervalNotationGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="inc-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Welcome
        </h2>
        <p className="mt-3">
          Welcome to the Interval Notation Calculator. This tool helps with math
          assignments by converting inequalities to interval notation and the
          other way around — both directions are supported.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Scroll for symbols, writing rules, and how to write all real numbers
          as (−∞, ∞).
        </p>
      </section>

      <section id="inc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is interval notation?
        </h2>
        <p className="mt-3">
          Interval notation describes subsets of the real line with endpoints
          and parentheses or brackets. ( ) exclude; [ ] include.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (a,b) · [a,b] · (a,b] · [a,b) · (−∞,a] · [a,∞)
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Endpoint inclusion decides the bracket. Infinity is never closed.
        </p>
      </section>

      <section id="inc-write" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How do I write in interval notation?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Find the left-most value (infimum).</li>
          <li>Use [ if included, ( if excluded.</li>
          <li>Add a comma, then the right-most value (supremum).</li>
          <li>Close with ] or ) the same way.</li>
          <li>Use ±∞ with parentheses for unbounded ends; ∪ for unions.</li>
        </ol>
      </section>

      <section id="inc-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this interval notation calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Choose inequality → interval or the reverse.</li>
          <li>Pick one-sided, two-sided, or compound (AND/OR).</li>
          <li>Enter bounds and operators (or paste interval text).</li>
          <li>Read interval, inequality, endpoints, and the number line.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="inc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...INC_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href="/tools/inequality-to-interval-notation-calculator"
              className="text-primary underline-offset-2 hover:underline"
            >
              Inequality to Interval Notation Calculator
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
