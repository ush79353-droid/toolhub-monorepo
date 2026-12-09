import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { AVG_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function AverageGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="avg-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the average calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter numbers in the input field.</li>
          <li>Separate values with commas, spaces, or new lines.</li>
          <li>Check that every token is a valid number.</li>
          <li>Read the sum, count, and average.</li>
          <li>Expand the step-by-step explanation.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="avg-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate an average
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          x̄ = Σxᵢ / n = Sum / Count
        </div>
        <p className="mt-3">Example: 4, 8, 12, 16, 20</p>
        <div className={`mt-3 ${formulaClass}`}>
          4+8+12+16+20 = 60 · n = 5 · 60/5 = 12
        </div>
      </section>

      <section id="avg-similar" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Similar concepts involving averages
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Arithmetic mean</strong> — sum ÷ count (this calculator).
          </li>
          <li>
            <strong>Median</strong> — middle value after sorting.
          </li>
          <li>
            <strong>Mode</strong> — most frequent value.
          </li>
          <li>
            <strong>Weighted average</strong> — x̄_w = Σ(wᵢxᵢ) / Σwᵢ.
          </li>
        </ul>
      </section>

      <section id="avg-behind" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Behind the scenes of the average calculator
        </h2>
        <p className="mt-3">
          The tool parses your list, validates each number, adds them to get S,
          counts n, then computes x̄ = S / n.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          S = Σ xᵢ · x̄ = S / n
        </div>
      </section>

      <section id="avg-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples of how to calculate an average
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (5+10+15)/3 = 10 · (10+20+30+40)/4 = 25
          <br />
          (2.5+3.5+4.5)/3 = 3.5 · (−5+0+5)/3 = 0
        </div>
      </section>

      <section id="avg-limits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          When can an average be misleading?
        </h2>
        <p className="mt-3">
          Extreme values pull the mean. For 10, 12, 13, 15, 100 the mean is 30 —
          higher than most of the data. The median may describe the center better
          in that case.
        </p>
        <p className={`mt-4 ${calloutClass}`}>
          Always look at the full dataset, not only the mean.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="avg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...AVG_FAQS]} />
        </div>
      </section>
    </div>
  );
}
