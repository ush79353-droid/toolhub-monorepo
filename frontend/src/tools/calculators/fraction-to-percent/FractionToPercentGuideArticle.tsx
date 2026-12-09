import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FTP_FAQS } from './content';

const related = [
  { slug: 'fraction-calculator', label: 'Fraction Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'ratio-calculator', label: 'Ratio Calculator' },
] as const;

const table = [
  { fraction: '1/2', decimal: '0.5', percent: '50%' },
  { fraction: '1/4', decimal: '0.25', percent: '25%' },
  { fraction: '3/4', decimal: '0.75', percent: '75%' },
  { fraction: '1/5', decimal: '0.2', percent: '20%' },
  { fraction: '1/10', decimal: '0.1', percent: '10%' },
  { fraction: '1/3', decimal: '0.333…', percent: '33.333…%' },
] as const;

export function FractionToPercentGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ftp-method" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Fraction to Percentage Method
        </h2>
        <p className="mt-3">
          Divide the numerator by the denominator, multiply by 100, then add %.
          Example: 3/4 → 3 ÷ 4 = 0.75 → 0.75 × 100 = 75%.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="ftp-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Fraction to Percentage Formula
        </h2>
        <p className="mt-3">
          (n / d) × 100 = p. Division makes a decimal; ×100 scales that decimal
          into a percentage.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="ftp-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>1/2 → 50%</li>
          <li>1/4 → 25%</li>
          <li>3/4 → 75%</li>
          <li>1/5 → 20%</li>
          <li>5/4 → 125%</li>
          <li>2/3 → 66.666…% (round with precision)</li>
        </ul>
      </section>

      <section id="ftp-reverse" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percentage to Fraction
        </h2>
        <p className="mt-3">
          Write the percent over 100 and simplify: 25% = 25/100 = 1/4; 75% =
          75/100 = 3/4; 12.5% = 12.5/100 = 1/8.
        </p>
      </section>

      <section id="ftp-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Why Fractions and Percentages Are Related
        </h2>
        <p className="mt-3">
          Fractions, decimals, and percents describe the same part of a whole —
          per one, per one, and per hundred.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Fraction</th>
                <th className="py-2 pr-3 font-semibold">Decimal</th>
                <th className="py-2 font-semibold">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={row.fraction} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.fraction}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.decimal}</td>
                  <td className="py-2 tabular-nums">{row.percent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ftp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...FTP_FAQS]} />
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
