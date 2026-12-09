import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { TP_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percent-error-calculator', label: 'Percent Error Calculator' },
  { slug: 'percentage-increase-calculator', label: 'Percentage Increase Calculator' },
  { slug: 'percentage-decrease-calculator', label: 'Percentage Decrease Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'average-percentage-calculator', label: 'Average Percentage Calculator' },
  { slug: 'doubling-time-calculator', label: 'Doubling Time Calculator' },
  { slug: 'time-duration-calculator', label: 'Time Duration Calculator' },
  { slug: 'hours-calculator', label: 'Hours Calculator' },
  { slug: 'time-calculator', label: 'Time Calculator' },
] as const;

export function TimePercentageGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="tp-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is Time Percentage?
        </h2>
        <p className="mt-3">
          A time percentage compares two durations and shows what share the
          first occupies of the second — useful for work schedules, study
          blocks, workouts, and project planning.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="tp-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Calculate Time Percentage
        </h2>
        <p className="mt-3">
          Time % = (first duration ÷ second duration) × 100. Example: 2 hours
          of 8 hours → (2 / 8) × 100 = 25%.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="tp-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Use Our Time Percentage Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter the first time duration and pick its unit.</li>
          <li>Enter the second time duration and pick its unit.</li>
          <li>Read the percentage — mixed units are converted automatically.</li>
        </ol>
      </section>

      <section id="tp-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Time Percentage Examples
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>2-hour task in an 8-hour day → 25%.</li>
          <li>1 hour of exercise in a 24-hour day → ≈ 4.17%.</li>
          <li>90 minutes of a 6-hour study block → 25%.</li>
          <li>1 hour of social media in 4 hours of leisure → 25%.</li>
        </ul>
      </section>

      <section id="tp-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Real-Life Applications
        </h2>
        <p className="mt-3">
          Track productivity shares, exercise vs rest, study vs free time, and
          project phase durations without hand-converting units.
        </p>
      </section>

      <section id="tp-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...TP_FAQS]} />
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
