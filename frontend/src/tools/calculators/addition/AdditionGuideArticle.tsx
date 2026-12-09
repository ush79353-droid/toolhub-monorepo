import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { ADD_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function AdditionGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="add-definition" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Addition definition math – what is an addend?
        </h2>
        <p className="mt-3">
          Summation (addition) totals two or more addends. An addend is a number
          being added. In 3 + 5 = 8, the addends are 3 and 5; the sum is 8.
          Addition is one of the four basic operations, written with +.
        </p>
        <div className={`mt-4 ${formulaClass}`}>A + B = C</div>
        <p className="mt-3 font-medium">Addition properties</p>
        <div className={`mt-3 ${formulaClass}`}>
          Commutative: A + B = B + A
          <br />
          Associative: (A + B) + C = A + (B + C)
          <br />
          Identity: A + 0 = A
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Order and grouping of addends do not change the sum.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="add-not-simple" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Add numbers – not so simple?
        </h2>
        <p className="mt-3">
          Small sums are easy by hand, but large numbers, long decimals, and many
          digits need careful place-value alignment. An addition calculator
          reduces those mistakes.
        </p>
        <div className={`mt-4 ${formulaClass}`}>3248 + 2386 = 5634</div>
        <p className={`mt-4 ${calloutClass}`}>
          Align digits by place value when adding by hand — ones under ones,
          tens under tens — then carry as needed.
        </p>
      </section>

      <section id="add-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Summation calculator – how does it add numbers?
        </h2>
        <p className="mt-3">
          The calculator takes addends A and B and returns their sum C. It
          handles integers, decimals, and negatives. More than two numbers can
          be added in theory (A + B + C + D), but this tool focuses on two
          inputs.
        </p>
        <div className={`mt-4 ${formulaClass}`}>125 + 75 = 200</div>
      </section>

      <section id="add-practice" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Addition calculator in practice
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          3248 + 2386 = 5634 · 12.75 + 8.25 = 21
        </div>
        <ol className="mt-4 list-decimal space-y-1.5 pl-5">
          <li>Enter the first number.</li>
          <li>Enter the second number.</li>
          <li>Read the sum C.</li>
          <li>Use Reload or Clear for another calculation.</li>
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="add-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...ADD_FAQS]} />
        </div>
      </section>
    </div>
  );
}
