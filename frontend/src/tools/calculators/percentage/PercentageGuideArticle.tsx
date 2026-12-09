import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { PCT_FAQS } from './content';

const related = [
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'fraction-to-percent-calculator', label: 'Fraction to Percent Calculator' },
  { slug: 'decimal-to-percent-converter', label: 'Decimal to Percent Converter' },
  { slug: 'percentage-discount-calculator', label: 'Percentage Discount Calculator' },
  { slug: 'doubling-time-calculator', label: 'Doubling Time Calculator' },
] as const;

export function PercentageGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="pct-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Use This Percentage Calculator
        </h2>
        <p className="mt-3">
          Choose a calculation type (percent of a number, proportion, reverse
          base, increase/decrease, change, difference, points, or discount
          helpers), enter two values, and read the live result with steps.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="pct-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is a Percentage?
        </h2>
        <p className="mt-3">
          Percent means “per hundred.” 50% = 50/100 = 0.5; 25% = 0.25; 100% = 1.
          The same idea can be written as a fraction, decimal, or percent.
        </p>
      </section>

      <section id="pct-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Percentages
        </h2>
        <p className="mt-3">
          Proportion: (part ÷ whole) × 100. Percent of a number: (percent ÷ 100)
          × number. Example: 25% of 200 = 50.
        </p>
      </section>

      <section id="pct-inc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Percentage Increase & Decrease
        </h2>
        <p className="mt-3">
          Increase = (new − original) ÷ original × 100. Decrease = (original −
          new) ÷ original × 100. Always relative to the original value.
        </p>
      </section>

      <section id="pct-change-diff" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Change vs Difference vs Points
        </h2>
        <p className="mt-3">
          Percentage change needs a starting base. Percentage difference uses
          |A−B| over the average of |A| and |B|. Percentage points are a simple
          subtraction of two percents (20% → 25% = 5 pp, not 25% relative).
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="pct-formulas" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Common Percentage Formulas
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
          <li>% of number: (X/100) × Y</li>
          <li>Proportion: (X/Y) × 100</li>
          <li>Reverse base: (X × 100) / Y</li>
          <li>Increase / change: (new − old) / old × 100</li>
          <li>Decrease: (old − new) / old × 100</li>
          <li>Difference: |A−B| / ((|A|+|B|)/2) × 100</li>
          <li>Points: %₂ − %₁</li>
          <li>After discount: P × (1 − d/100)</li>
          <li>Before discount: P / (1 − d/100)</li>
        </ul>
      </section>

      <section id="pct-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Practical Examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>10% of 500 = 50; 25% of 200 = 50</li>
          <li>50 of 200 = 25%; 80 is 20% of 400</li>
          <li>100 → 150 = 50% increase; 200 → 150 = 25% decrease</li>
          <li>$100 with 20% off = $80; $80 after 20% off → original $100</li>
        </ul>
      </section>

      <section id="pct-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PCT_FAQS]} />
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
