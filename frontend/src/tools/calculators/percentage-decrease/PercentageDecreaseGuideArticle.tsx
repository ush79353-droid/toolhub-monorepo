import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PD_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'percentage-discount-calculator', label: 'Percentage Discount Calculator' },
  { slug: 'fraction-to-percent-calculator', label: 'Fraction to Percent Calculator' },
] as const;

const table = [
  { i: '100', f: '90', d: '10%' },
  { i: '100', f: '80', d: '20%' },
  { i: '100', f: '75', d: '25%' },
  { i: '200', f: '150', d: '25%' },
  { i: '500', f: '400', d: '20%' },
  { i: '750', f: '600', d: '20%' },
  { i: '100', f: '50', d: '50%' },
  { i: '100', f: '0', d: '100%' },
] as const;

export function PercentageDecreaseGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pd-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Do I Calculate Percent Decrease?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Subtract the final value from the initial value.</li>
          <li>Divide that difference by the initial value.</li>
          <li>Multiply by 100.</li>
          <li>Read the result as a percentage decrease.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pd-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percent Decrease Formula
        </h2>
        <p className="mt-3">
          (Initial − Final) / Initial × 100. Example: (100 − 80) / 100 × 100 =
          20%.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pd-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Worked Example
        </h2>
        <p className="mt-3">
          Price falls from $750 to $600. Difference = 150. 150 / 750 × 100 =
          20% decrease. 80% of the original price remains.
        </p>
      </section>

      <section id="pd-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Real-Life Applications
        </h2>
        <p className="mt-3">
          Discounts, revenue drops, expense cuts, population decline, weight
          loss tracking, and stock drawdowns all use percentage decrease when
          comparing a later value to an earlier base.
        </p>
      </section>

      <section id="pd-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related Concepts
        </h2>
        <p className="mt-3">
          Percentage change can be + or −. Percentage difference compares two
          peers without a preferred base. Remaining % = 100 − decrease %.
          Discount % is a common special case of decrease.
        </p>
      </section>

      <section id="pd-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples Table
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Initial</th>
                <th className="py-2 pr-3 font-semibold">Final</th>
                <th className="py-2 font-semibold">Decrease</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.i}-${row.f}`} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.i}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.f}</td>
                  <td className="py-2 tabular-nums">{row.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PD_FAQS]} />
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
