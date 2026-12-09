import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PDIFF_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-decrease-calculator', label: 'Percentage Decrease Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'fraction-to-percent-calculator', label: 'Fraction to Percent Calculator' },
] as const;

const table = [
  { a: '80', b: '100', abs: '20', pd: '22.22%' },
  { a: '50', b: '75', abs: '25', pd: '40%' },
  { a: '100', b: '100', abs: '0', pd: '0%' },
  { a: '20', b: '30', abs: '10', pd: '40%' },
  { a: '200', b: '250', abs: '50', pd: '22.22%' },
  { a: '40', b: '60', abs: '20', pd: '40%' },
  { a: '10', b: '15', abs: '5', pd: '40%' },
] as const;

export function PercentageDifferenceGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pdiff-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Use Percentage Difference Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter the first numerical value.</li>
          <li>Enter the second numerical value.</li>
          <li>The calculator finds the absolute difference.</li>
          <li>It calculates the average magnitude.</li>
          <li>It divides the difference by the average, then multiplies by 100.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pdiff-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is Percentage Difference?
        </h2>
        <p className="mt-3">
          Percentage difference measures the relative gap between two values
          using their average as the reference. Use it when neither value is the
          original or starting amount — for prices, lab readings, or paired
          measurements.
        </p>
      </section>

      <section id="pdiff-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Find the Percentage Difference
        </h2>
        <p className="mt-3">
          Example: 80 and 100. Absolute difference = 20. Average = 90. 20 / 90 ×
          100 = 22.22%.
        </p>
      </section>

      <section id="pdiff-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          The Percentage Difference Formula
        </h2>
        <p className="mt-3">
          PD = |A − B| / ((|A| + |B|) / 2) × 100. The average magnitude keeps the
          comparison symmetric so neither value is privileged as a base.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pdiff-when" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          When Is It Useful — and When Confusing?
        </h2>
        <p className="mt-3">
          Useful for independent measurements, peer prices, and experiments
          without a designated original. Prefer percentage change when you have
          a clear starting value and a new value. Convert units so both inputs
          share the same scale before comparing.
        </p>
      </section>

      <section id="pdiff-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related Concepts
        </h2>
        <p className="mt-3">
          Percentage change / increase / decrease use an original base.
          Absolute difference is the raw |A − B|. Percentage error compares an
          observation to an accepted reference — different from symmetric
          difference.
        </p>
      </section>

      <section id="pdiff-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical Examples
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">First</th>
                <th className="py-2 pr-3 font-semibold">Second</th>
                <th className="py-2 pr-3 font-semibold">|A−B|</th>
                <th className="py-2 font-semibold">Difference</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.a}-${row.b}`} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.a}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.b}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.abs}</td>
                  <td className="py-2 tabular-nums">{row.pd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pdiff-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PDIFF_FAQS]} />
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
