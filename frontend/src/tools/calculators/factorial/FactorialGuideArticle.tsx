import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FACT_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

const TABLE: readonly [string, string][] = [
  ['0', '1'],
  ['1', '1'],
  ['2', '2'],
  ['3', '6'],
  ['4', '24'],
  ['5', '120'],
  ['6', '720'],
  ['7', '5,040'],
  ['8', '40,320'],
  ['9', '362,880'],
  ['10', '3,628,800'],
  ['12', '479,001,600'],
  ['15', '1,307,674,368,000'],
  ['20', '2,432,902,008,176,640,000'],
];

export function FactorialGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="fact-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a factorial?
        </h2>
        <p className="mt-3">
          A factorial multiplies every positive integer from n down to 1. The
          notation is n!.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          n! = n × (n−1) × … × 2 × 1 · 0! = 1 · 4! = 24
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Factorials grow extremely fast — each step multiplies by a larger
          integer.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="fact-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate factorials
        </h2>
        <p className="mt-3">
          Iteratively multiply, or use the recursive rule n! = n × (n−1)! with
          base 0! = 1.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          5! = 5 × 4! = 5 × 4 × 3 × 2 × 1 = 120
        </div>
      </section>

      <section id="fact-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Properties of factorials
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          n! = n×(n−1)! · (n+1)! = (n+1)×n! · n!/(n−1)! = n
          <br />
          n!/(n−k)! = n(n−1)⋯(n−k+1)
        </div>
      </section>

      <section id="fact-gamma" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Factorials and non-integer values
        </h2>
        <p className="mt-3">
          The Gamma function extends factorial ideas: Γ(n) = (n−1)! for positive
          integers n. This calculator&apos;s standard mode stays on non-negative
          integers and does not silently accept decimals.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          (1/2)! = Γ(3/2) = √π / 2
        </div>
      </section>

      <section id="fact-double" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a double factorial?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          7!! = 7×5×3×1 = 105 · 8!! = 8×6×4×2 = 384
        </div>
        <p className="mt-3">
          Double factorial is not the square of a factorial.
        </p>
      </section>

      <section id="fact-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Common factorial values
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[14rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">n</th>
                <th className="py-2 font-medium">n!</th>
              </tr>
            </thead>
            <tbody>
              {TABLE.map(([n, v]) => (
                <tr key={n} className="border-b border-border/60">
                  <td className="py-1.5 pr-3 tabular-nums">{n}</td>
                  <td className="py-1.5 tabular-nums">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="fact-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Applications of factorials
        </h2>
        <p className="mt-3">
          Permutations P(n) = n!, combinations C(n,r) = n!/(r!(n−r)!),
          probability counting, and recursive algorithms all use factorials.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          C(5,2) = 5!/(2!3!) = 10 · 4! arrangements of 4 distinct objects = 24
        </div>
      </section>

      <section id="fact-code" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Factorials in programming
        </h2>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 p-3 text-xs leading-5 text-accent">
{`function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("bad n");
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}`}
        </pre>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="fact-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FACT_FAQS]} />
        </div>
      </section>
    </div>
  );
}
