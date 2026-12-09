import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PP_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-difference-calculator', label: 'Percentage Difference Calculator' },
  { slug: 'percentage-increase-calculator', label: 'Percentage Increase Calculator' },
  { slug: 'percentage-decrease-calculator', label: 'Percentage Decrease Calculator' },
  { slug: 'percentage-of-a-percentage-calculator', label: 'Percentage of a Percentage Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'basis-point-calculator', label: 'Basis Point Calculator' },
] as const;

const table = [
  { a: '20%', b: '25%', d: '+5 pp' },
  { a: '5%', b: '7%', d: '+2 pp' },
  { a: '50%', b: '40%', d: '−10 pp' },
  { a: '10%', b: '15%', d: '+5 pp' },
  { a: '75%', b: '80%', d: '+5 pp' },
  { a: '30%', b: '30%', d: '0 pp' },
  { a: '12.5%', b: '17.5%', d: '+5 pp' },
  { a: '90%', b: '85%', d: '−5 pp' },
] as const;

export function PercentagePointGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pp-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is a Percentage Point?
        </h2>
        <p className="mt-3">
          A percentage point (pp / p.p.) is the unit for the arithmetic
          difference between two percentages. Rising from 20% to 25% is a 5
          percentage point increase — not the same as a 25% relative increase.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pp-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Do You Calculate Percentage Points?
        </h2>
        <p className="mt-3">
          PP = P₂ − P₁. Unemployment 5% → 7% is +2 pp. Positive = increase;
          negative = decrease; zero = no change.
        </p>
      </section>

      <section id="pp-diff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percentage Points vs Percentages
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Concept</th>
                <th className="py-2 pr-3 font-semibold">Meaning</th>
                <th className="py-2 font-semibold">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Percentage</td>
                <td className="py-2 pr-3">Proportion of 100</td>
                <td className="py-2">25%</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Percentage points</td>
                <td className="py-2 pr-3">Arithmetic gap</td>
                <td className="py-2">25% − 20% = 5 pp</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Relative % change</td>
                <td className="py-2 pr-3">Change vs original</td>
                <td className="py-2">+25%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pp-bps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Convert Basis Points into Percentages
        </h2>
        <p className="mt-3">
          1 percentage point = 100 basis points. 150 bps = 1.5 pp. 50 bps =
          0.50 pp. See also the{' '}
          <Link
            href="/tools/basis-point-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Basis Point Calculator
          </Link>
          .
        </p>
      </section>

      <section id="pp-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Real-World Applications
        </h2>
        <p className="mt-3">
          Unemployment, interest rates, inflation, polling, market share,
          conversion rates, and academic pass rates are commonly reported in
          percentage points so absolute level changes stay clear.
        </p>
      </section>

      <section id="pp-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical Examples
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Initial</th>
                <th className="py-2 pr-3 font-semibold">Final</th>
                <th className="py-2 font-semibold">Difference</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.a}-${row.b}`} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.a}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.b}</td>
                  <td className="py-2 tabular-nums">{row.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PP_FAQS]} />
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
