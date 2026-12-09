import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { RC_FAQS } from './content';

const related = [
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'percentage-change-calculator', label: 'Percentage Change Calculator' },
  { slug: 'percentage-increase-calculator', label: 'Percentage Increase Calculator' },
  { slug: 'percentage-decrease-calculator', label: 'Percentage Decrease Calculator' },
  { slug: 'percentage-difference-calculator', label: 'Percentage Difference Calculator' },
  { slug: 'percent-error-calculator', label: 'Percent Error Calculator' },
] as const;

export function RelativeChangeGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="rc-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is Relative Change?
        </h2>
        <p className="mt-3">
          Relative change measures how much a value moved relative to its
          starting amount: (x₂ − x₁) / |x₁|. It is unitless — 4 km to 6 km is
          the same 0.5 (50%) as any proportional pair.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Note: the initial value cannot be zero — relative change is undefined
          when the initial value is zero.
        </p>
      </section>

      <section id="rc-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Do You Calculate Relative Change?
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Subtract initial from final: x₂ − x₁.</li>
          <li>Divide by |x₁| to get the relative change.</li>
          <li>Multiply by 100 for the percentage.</li>
        </ol>
      </section>

      <section id="rc-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Example Problems
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>7 → 15: (15 − 7) / 7 ≈ 1.1429 → 114.29%.</li>
          <li>75 → 25: −50 / 75 ≈ −0.6667 → −66.67% (decrease).</li>
          <li>80 → 75: −5 / 80 = −0.0625 → −6.25%.</li>
        </ul>
      </section>

      <section id="rc-error" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Relative Error
        </h2>
        <p className="mt-3">
          Relative error is a related idea that compares a theoretical value to
          an experimental one using absolute difference: |TV − OV| / |TV| × 100.
          It does not keep direction. See the{' '}
          <Link
            href="/tools/percent-error-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percent Error Calculator
          </Link>
          .
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="rc-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Using This Relative Change Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>Enter the initial (reference) value.</li>
          <li>Enter the final value.</li>
          <li>Read relative change and relative change % automatically.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          For directional % increase/decrease helpers, try the{' '}
          <Link
            href="/tools/percentage-change-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Percentage Change Calculator
          </Link>
          .
        </p>
      </section>

      <section id="rc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...RC_FAQS]} />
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
