import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE, pascalTriangleRows } from './calculation';
import { BC_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

const PASCAL = pascalTriangleRows(5);

export function BinomialCoefficientGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="bc-intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Introduction
        </h2>
        <p className="mt-3">
          Welcome to the Binomial Coefficient Calculator — count ways to select
          k objects from n without regard to order (n choose k).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="bc-binomial" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a binomial?
        </h2>
        <p className="mt-3">
          A binomial is an expression with two terms, such as x + 1, a + b, or
          x² + 3. Expanding (a + b)ⁿ uses binomial coefficients as the numeric
          multipliers of each power product.
        </p>
        <div className={`mt-4 ${formulaClass}`}>(a + b)ⁿ</div>
      </section>

      <section id="bc-combination" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          A combination: meaning
        </h2>
        <p className="mt-3">
          A combination selects objects where order does not matter — choosing
          Alice and Bob is the same as Bob and Alice.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          C(n, k) = n! / (k! (n − k)!)
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          n = total available · k = number selected · order ignored
        </p>
      </section>

      <section id="bc-perm" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Permutation vs. combination
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Feature</th>
                <th className="py-2 pr-3 font-semibold">Permutation</th>
                <th className="py-2 font-semibold">Combination</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3 text-accent">Order</td>
                <td className="py-2 pr-3">Matters</td>
                <td className="py-2">Does not matter</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3 text-accent">Formula</td>
                <td className="py-2 pr-3">n! / (n − k)!</td>
                <td className="py-2">n! / (k! (n − k)!)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-accent">Example</td>
                <td className="py-2 pr-3">Assigning positions</td>
                <td className="py-2">Selecting a team</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="bc-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example: using the binomial coefficient calculator
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          C(5, 2) = 5! / (2! · 3!) = 120 / 12 = 10
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Another example: C(10, 3) = 120.
        </p>
      </section>

      <section id="bc-theorem" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          The binomial theorem
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏ bᵏ
        </div>
        <p className="mt-3">
          For n = 3: (a + b)³ = a³ + 3a²b + 3ab² + b³ — coefficients 1, 3, 3, 1
          are C(3, k).
        </p>
      </section>

      <section id="bc-pascal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Pascal&apos;s triangle and binomial coefficients
        </h2>
        <p className="mt-3">
          Each interior entry is the sum of the two above it: C(n, k) =
          C(n−1, k−1) + C(n−1, k).
        </p>
        <div className="mt-4 space-y-1 overflow-x-auto text-center font-medium tabular-nums">
          {PASCAL.map((row, n) => (
            <p key={n} className="whitespace-nowrap tracking-wider">
              {row.map((v) => v.toString()).join('  ')}
            </p>
          ))}
        </div>
      </section>

      <section id="bc-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the binomial coefficient calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter total items n.</li>
          <li>Enter how many to choose k.</li>
          <li>Read the exact C(n, k) result and optional steps.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="bc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...BC_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <Link
              href="/tools/bessel-function-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Bessel Function Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/adding-and-subtracting-polynomials-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Adding and Subtracting Polynomials Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/percentage-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Percentage Calculator
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
