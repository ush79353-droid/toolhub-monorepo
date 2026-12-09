import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PI_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-decrease-calculator', label: 'Percentage Decrease Calculator' },
  { slug: 'percentage-difference-calculator', label: 'Percentage Difference Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'fraction-to-percent-calculator', label: 'Fraction to Percent Calculator' },
] as const;

const table = [
  { i: '100', f: '150', d: '50', p: '50%' },
  { i: '100', f: '120', d: '20', p: '20%' },
  { i: '200', f: '250', d: '50', p: '25%' },
  { i: '500', f: '600', d: '100', p: '20%' },
  { i: '750', f: '900', d: '150', p: '20%' },
  { i: '1000', f: '1250', d: '250', p: '25%' },
  { i: '50', f: '75', d: '25', p: '50%' },
] as const;

export function PercentageIncreaseGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pi-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Percent Increase
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Find the difference between the final and initial values.</li>
          <li>Divide the difference by the initial value.</li>
          <li>Multiply by 100.</li>
          <li>Interpret the answer as a percentage increase.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pi-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percent Increase Formula
        </h2>
        <p className="mt-3">
          (Final − Initial) / Initial × 100. Example: (150 − 100) / 100 × 100 =
          50%.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pi-decrease" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Calculating Percent Decrease
        </h2>
        <p className="mt-3">
          Use (Initial − Final) / Initial × 100 when the value falls. Example:
          200 → 150 is a 25% decrease. Switch the calculator mode when the
          direction of change is a reduction.
        </p>
      </section>

      <section id="pi-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Real-Life Applications
        </h2>
        <p className="mt-3">
          Salary raises, price hikes, revenue growth, inflation, investment
          returns, population growth, and score improvements all use percentage
          increase relative to a clear starting amount.
        </p>
      </section>

      <section id="pi-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Closely Related Topics
        </h2>
        <p className="mt-3">
          Percentage change can be + or −. Percentage difference uses the
          average of both values, not the original. Successive increases
          compound: 10% then 10% on 100 → 121 (21% total), not 20%.
        </p>
      </section>

      <section id="pi-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical Examples
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Initial</th>
                <th className="py-2 pr-3 font-semibold">Final</th>
                <th className="py-2 pr-3 font-semibold">Increase</th>
                <th className="py-2 font-semibold">%</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.i}-${row.f}`} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.i}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.f}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.d}</td>
                  <td className="py-2 tabular-nums">{row.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PI_FAQS]} />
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
