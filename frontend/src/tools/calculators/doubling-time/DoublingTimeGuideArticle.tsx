import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DBL_FAQS } from './content';

const related = [
  { slug: 'compound-interest-calculator', label: 'Compound Interest Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'cell-doubling-time-calculator', label: 'Cell Doubling Time Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
] as const;

const table = [
  { rate: '1%', t: '69.66' },
  { rate: '2%', t: '35.00' },
  { rate: '3%', t: '23.45' },
  { rate: '5%', t: '14.21' },
  { rate: '8%', t: '9.01' },
  { rate: '10%', t: '7.27' },
  { rate: '12%', t: '6.12' },
  { rate: '15%', t: '4.96' },
  { rate: '20%', t: '3.80' },
  { rate: '25%', t: '3.11' },
] as const;

export function DoublingTimeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dbl-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is Doubling Time?
        </h2>
        <p className="mt-3">
          Doubling time is how long a quantity takes to become twice its starting
          value under a constant growth model — useful for populations,
          investments, and other exponential processes.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dbl-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Doubling Time Formula
        </h2>
        <p className="mt-3">
          Discrete compounding: t = ln(2) / ln(1+r). Continuous growth: t =
          ln(2) / r. Here r is the growth rate as a decimal per period (8% →
          0.08).
        </p>
      </section>

      <section id="dbl-limits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Limitations
        </h2>
        <p className="mt-3">
          The model assumes a constant rate. Real growth often slows, speeds up,
          or reverses — so long-range doubling estimates are educational, not
          guarantees.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="dbl-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Doubling Time — Example
        </h2>
        <p className="mt-3">
          At 10% per year (discrete): t = ln(2) / ln(1.10) ≈ 7.27 years. At 8%:
          ≈ 9.01 years. At 2%: ≈ 35.00 years.
        </p>
      </section>

      <section id="dbl-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical Applications
        </h2>
        <p className="mt-3">
          Used for population estimates, bacterial growth in the exponential
          phase, compound interest intuition, and technology adoption — always
          with the constant-rate caveat.
        </p>
      </section>

      <section id="dbl-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Comparison Table (Discrete)
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Growth rate</th>
                <th className="py-2 font-semibold">≈ Doubling time (periods)</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={row.rate} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.rate}</td>
                  <td className="py-2 tabular-nums">{row.t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="dbl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DBL_FAQS]} />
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
