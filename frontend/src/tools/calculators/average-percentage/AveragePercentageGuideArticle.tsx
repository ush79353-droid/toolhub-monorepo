import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { AVG_PCT_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-difference-calculator', label: 'Percentage Difference Calculator' },
  { slug: 'average-calculator', label: 'Average Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
] as const;

export function AveragePercentageGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="avg-pct-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Average Percentages
        </h2>
        <p className="mt-3">
          When every percentage matters equally, add the values and divide by
          how many you have. Example: (70% + 80% + 90%) ÷ 3 = 80%.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="avg-pct-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is an Average Percentage?
        </h2>
        <p className="mt-3">
          An average percentage is the mean of several percent figures — test
          scores, survey shares, or performance rates. It is not the same as
          percentage change or a percentage-point gap between two values.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="avg-pct-weighted" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          The Weighted Average of Percentages
        </h2>
        <p className="mt-3">
          Use weights when some results matter more. Assignment 80% (weight 20),
          midterm 90% (30), final 70% (50) → (80×20 + 90×30 + 70×50) ÷ 100 = 78%.
        </p>
      </section>

      <section id="avg-pct-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Examples
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Test scores 85%, 90%, 75%, 80% → (85 + 90 + 75 + 80) ÷ 4 ={' '}
            <strong className="font-semibold">82.5%</strong>
          </li>
          <li>
            Monthly growth 5%, 10%, 15%, 20% → average{' '}
            <strong className="font-semibold">12.5%</strong>
          </li>
          <li>
            Weighted grades 80/20, 90/30, 70/50 →{' '}
            <strong className="font-semibold">78%</strong>
          </li>
        </ul>
      </section>

      <section id="avg-pct-when" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          When Should You Use a Weighted Average?
        </h2>
        <p className="mt-3">
          Prefer weights for syllabus grades, portfolio returns, surveys with
          different sample sizes, or any mix where parts are not equally
          important. A plain average of percentages with unequal denominators
          can be misleading.
        </p>
      </section>

      <section id="avg-pct-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...AVG_PCT_FAQS]} />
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
