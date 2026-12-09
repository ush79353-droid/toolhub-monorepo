import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { POP_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-increase-calculator', label: 'Percentage Increase Calculator' },
  { slug: 'percentage-decrease-calculator', label: 'Percentage Decrease Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-difference-calculator', label: 'Percentage Difference Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'fraction-to-percent-calculator', label: 'Fraction to Percent Calculator' },
  { slug: 'decimal-to-percent-converter', label: 'Decimal to Percent Converter' },
] as const;

const table = [
  { a: '10%', b: '10%', r: '1%' },
  { a: '20%', b: '50%', r: '10%' },
  { a: '25%', b: '80%', r: '20%' },
  { a: '40%', b: '90%', r: '36%' },
  { a: '50%', b: '50%', r: '25%' },
  { a: '60%', b: '75%', r: '45%' },
  { a: '80%', b: '80%', r: '64%' },
  { a: '90%', b: '90%', r: '81%' },
] as const;

export function PercentageOfPercentageGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pop-of-number" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Calculate Percentage of a Number
        </h2>
        <p className="mt-3">
          Amount = (percentage / 100) × total. Example: 80% of 125 = 100. Use
          this for discounts, grades, and financial shares.
        </p>
      </section>

      <section id="pop-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Use This Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>
            Percentage of a percentage: enter two percents and read the
            cumulative result (P₁ × P₂ / 100).
          </li>
          <li>
            Percentage of a value: enter a percent and a number to get the
            amount.
          </li>
          <li>
            Successive changes: apply two increases/decreases to a base value
            in order.
          </li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pop-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example: 40% of 90%
        </h2>
        <p className="mt-3">
          (40 × 90) / 100 = 36%. On a base of 100: 90% → 90, then 40% of 90 →
          36. Order of the two multiplications does not change the product.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pop-meaning" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percent of a Percent
        </h2>
        <p className="mt-3">
          Percentages are proportions of a whole. Multiplying two percents
          finds a share of a share. That is different from percentage points
          (absolute gaps) and from compounding successive changes on a value.
        </p>
      </section>

      <section id="pop-successive" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Successive Percentage Calculations
        </h2>
        <p className="mt-3">
          100 up 10% → 110, then up 20% → 132 (32% total), not 30%. Always apply
          each change to the updated amount.
        </p>
      </section>

      <section id="pop-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical Examples
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">First %</th>
                <th className="py-2 pr-3 font-semibold">Second %</th>
                <th className="py-2 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.a}-${row.b}`} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.a}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.b}</td>
                  <td className="py-2 tabular-nums">{row.r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pop-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...POP_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
