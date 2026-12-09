import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DTP_FAQS } from './content';

const related = [
  { slug: 'fraction-to-percent-calculator', label: 'Fraction to Percent Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
] as const;

const table = [
  { decimal: '0.1', percent: '10%' },
  { decimal: '0.2', percent: '20%' },
  { decimal: '0.25', percent: '25%' },
  { decimal: '0.5', percent: '50%' },
  { decimal: '0.65', percent: '65%' },
  { decimal: '0.75', percent: '75%' },
  { decimal: '0.8', percent: '80%' },
  { decimal: '1.0', percent: '100%' },
  { decimal: '1.5', percent: '150%' },
  { decimal: '2.0', percent: '200%' },
] as const;

export function DecimalToPercentGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dtp-decimals" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Are Decimals?
        </h2>
        <p className="mt-3">
          Decimals use a point to show tenths, hundredths, and thousandths of a
          whole — for example 0.5 (5 tenths), 0.25 (25 hundredths), and 0.125
          (125 thousandths).
        </p>
      </section>

      <section id="dtp-percents" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Are Percentages?
        </h2>
        <p className="mt-3">
          A percentage is “per hundred.” 50% means 50/100, the same proportion
          as 0.5. Percents are another way to write decimals and fractions.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dtp-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Convert Decimal to Percent by Hand
        </h2>
        <p className="mt-3">
          Multiply by 100 and add %. Shortcut: move the decimal point two
          places right — 0.45 → 45%.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="dtp-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>0.5 → 50%</li>
          <li>0.8 → 80%</li>
          <li>0.37 → 37%</li>
          <li>0.125 → 12.5%</li>
          <li>0.0045 → 0.45%</li>
          <li>1.25 → 125%</li>
          <li>2.75 → 275%</li>
          <li>−0.25 → −25%</li>
        </ul>
      </section>

      <section id="dtp-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Use This Converter
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter the decimal value.</li>
          <li>Choose display precision.</li>
          <li>Read the percentage and expand the steps if needed.</li>
          <li>Copy or share the result.</li>
        </ol>
      </section>

      <section id="dtp-reverse" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Convert Percent to a Decimal
        </h2>
        <p className="mt-3">
          Divide by 100 (or move the point two places left): 50% → 0.5, 12.5% →
          0.125, 125% → 1.25. Open the “Percentage to decimal” panel in the
          calculator for the reverse path.
        </p>
      </section>

      <section id="dtp-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Comparison Table
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[240px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Decimal</th>
                <th className="py-2 font-semibold">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={row.decimal} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.decimal}</td>
                  <td className="py-2 tabular-nums">{row.percent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="dtp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DTP_FAQS]} />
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
