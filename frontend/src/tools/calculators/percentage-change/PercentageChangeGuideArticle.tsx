import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PC_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'fraction-to-percent-calculator', label: 'Fraction to Percent Calculator' },
  { slug: 'decimal-to-percent-converter', label: 'Decimal to Percent Converter' },
  { slug: 'percentage-discount-calculator', label: 'Percentage Discount Calculator' },
] as const;

const table = [
  { o: '100', n: '150', c: '+50%' },
  { o: '100', n: '125', c: '+25%' },
  { o: '200', n: '150', c: '−25%' },
  { o: '500', n: '400', c: '−20%' },
  { o: '80', n: '100', c: '+25%' },
  { o: '100', n: '100', c: '0%' },
] as const;

export function PercentageChangeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is Percentage Change?
        </h2>
        <p className="mt-3">
          Percentage change measures how much a value moved relative to its
          original amount — used for prices, salaries, populations, and other
          time-to-time comparisons.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Percentage Change
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Identify original and new values.</li>
          <li>Subtract original from new.</li>
          <li>Divide by the original.</li>
          <li>Multiply by 100.</li>
        </ol>
      </section>

      <section id="pc-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percentage Change Formula
        </h2>
        <p className="mt-3">
          (V₂ − V₁) / V₁ × 100. Positive → increase; negative → decrease (when
          V₁ is positive); zero → no change.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pc-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>100 → 150 = +50%</li>
          <li>200 → 150 = −25%</li>
          <li>80 → 100 = +25%</li>
          <li>500 → 400 = −20%</li>
        </ul>
      </section>

      <section id="pc-negative" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Negative Numbers
        </h2>
        <p className="mt-3">
          Keep the signed original in the denominator. Crossing zero or moving
          between two negatives can look counterintuitive — percentage
          difference is often clearer when neither value is a natural base.
        </p>
      </section>

      <section id="pc-vs-diff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percentage Change vs Percentage Difference
        </h2>
        <p className="mt-3">
          Change needs an original. Difference uses |A−B| over the average of
          |A| and |B|. Use change for before/after; use difference for two
          peers without a preferred base.
        </p>
      </section>

      <section id="pc-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Reference Table
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Original</th>
                <th className="py-2 pr-3 font-semibold">New</th>
                <th className="py-2 font-semibold">Percentage change</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.o}-${row.n}`} className="border-b border-border/70">
                  <td className="py-2 pr-3 tabular-nums">{row.o}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.n}</td>
                  <td className="py-2 tabular-nums">{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PC_FAQS]} />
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
