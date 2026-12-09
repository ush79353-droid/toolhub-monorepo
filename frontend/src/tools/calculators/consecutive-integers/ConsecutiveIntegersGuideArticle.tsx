import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CI_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function ConsecutiveIntegersGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ci-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are consecutive integers?
        </h2>
        <p className="mt-3">
          Consecutive integers follow one another with a difference of exactly
          one. They may be positive, negative, or include zero.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          n, n+1, n+2, …, n+k−1
          <br />
          1,2,3,4,5 · −5,−4,−3,−2,−1
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ci-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Properties of consecutive integers
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Difference between consecutive integers is always 1.</li>
          <li>Any two consecutive integers: one even, one odd.</li>
          <li>Sum of two consecutive integers is odd.</li>
          <li>Product of two consecutive integers is even.</li>
          <li>Among three consecutive integers, one is divisible by 3.</li>
          <li>Average equals (first + last) / 2.</li>
        </ul>
        <p className={`mt-4 ${calloutClass}`}>
          Consecutive even/odd sequences use common difference 2, not 1.
        </p>
      </section>

      <section id="ci-sum" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Sum of consecutive integers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          S = k(a+l)/2 · S = k(2n+k−1)/2
          <br />
          2+3+4+5+6 = 20
        </div>
      </section>

      <section id="ci-even" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Consecutive even integers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          n, n+2, n+4, … · 2,4,6,8,10
          <br />
          S = k(n+k−1)
        </div>
      </section>

      <section id="ci-odd" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Consecutive odd integers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          n, n+2, n+4, … · 1,3,5,7,9
          <br />
          S = k(n+k−1)
        </div>
      </section>

      <section id="ci-from-sum" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find consecutive integers from their sum
        </h2>
        <p className="mt-3">
          For five consecutive integers summing to 35:
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          n = (2·35 − 5·4)/(2·5) = 5 → 5,6,7,8,9
        </div>
      </section>

      <section id="ci-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of consecutive integers
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          4+5+6=15 · 10…14 sum 60
          <br />
          Even 2+4+6+8=20 · Odd 1+3+5+7=16
          <br />
          −4+−3+−2+−1+0 = −10
        </div>
      </section>

      <section id="ci-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Applications of consecutive integers
        </h2>
        <p className="mt-3">
          Algebra word problems, arithmetic progressions, number theory, and
          exam-style “find n consecutive integers summing to S” questions.
        </p>
      </section>

      <section id="ci-using" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the consecutive integers calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Select the calculation type.</li>
          <li>Enter start, count, sum, or end as required.</li>
          <li>Review the sequence, sum, and average.</li>
          <li>Open the step-by-step solution for details.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ci-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CI_FAQS]} />
        </div>
      </section>
    </div>
  );
}
