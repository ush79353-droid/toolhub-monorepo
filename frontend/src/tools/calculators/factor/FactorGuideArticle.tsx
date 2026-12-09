import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FAC_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

const REF_ROWS: readonly [string, string][] = [
  ['2', '1, 2'],
  ['3', '1, 3'],
  ['4', '1, 2, 4'],
  ['6', '1, 2, 3, 6'],
  ['8', '1, 2, 4, 8'],
  ['10', '1, 2, 5, 10'],
  ['12', '1, 2, 3, 4, 6, 12'],
  ['15', '1, 3, 5, 15'],
  ['18', '1, 2, 3, 6, 9, 18'],
  ['20', '1, 2, 4, 5, 10, 20'],
  ['24', '1, 2, 3, 4, 6, 8, 12, 24'],
  ['30', '1, 2, 3, 5, 6, 10, 15, 30'],
  ['36', '1, 2, 3, 4, 6, 9, 12, 18, 36'],
  ['48', '1, 2, 3, 4, 6, 8, 12, 16, 24, 48'],
  ['60', '1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60'],
];

export function FactorGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="fac-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a factor?
        </h2>
        <p className="mt-3">
          A factor divides another integer with no remainder. If 3×4 = 12, then
          3 and 4 are factors of 12.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          a is a factor of n ⟺ n mod a = 0
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Primes have exactly two positive factors (1 and themselves).
          Composites have more. 1 is neither; 0 has infinitely many divisors.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="fac-div" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Divisibility rules
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          2: last digit even · 3: digit sum ÷3 · 4: last 2 digits ÷4
          <br />
          5: ends in 0 or 5 · 6: both 2 and 3 · 8: last 3 digits ÷8
          <br />
          9: digit sum ÷9 · 10: ends in 0 · 11: alternating digit difference
          <br />
          12: both 3 and 4
        </div>
      </section>

      <section id="fac-pairs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Factor pairs
        </h2>
        <p className="mt-3">
          Factor pairs are (a, b) with a×b = |n| and a ≤ b. Perfect squares
          include a middle pair like 6×6 for 36.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          24 → 1×24, 2×12, 3×8, 4×6
        </div>
      </section>

      <section id="fac-prime" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Prime factorization
        </h2>
        <p className="mt-3">
          Every integer &gt; 1 factors uniquely into primes (fundamental theorem
          of arithmetic), up to order.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          60 = 2²×3×5 · 36 = 2²×3² · 84 = 2²×3×7
        </div>
      </section>

      <section id="fac-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find all factors of a number
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Let N = |n|.</li>
          <li>For each i from 1 to √N, if N mod i = 0, keep i and N/i.</li>
          <li>Deduplicate when i = N/i (perfect squares).</li>
          <li>Sort ascending.</li>
        </ol>
      </section>

      <section id="fac-ref" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are the factors of different numbers?
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">Number</th>
                <th className="py-2 font-medium">Factors</th>
              </tr>
            </thead>
            <tbody>
              {REF_ROWS.map(([n, f]) => (
                <tr key={n} className="border-b border-border/60">
                  <td className="py-1.5 pr-3 tabular-nums">{n}</td>
                  <td className="py-1.5 tabular-nums">{f}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="fac-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FAC_FAQS]} />
        </div>
      </section>
    </div>
  );
}
