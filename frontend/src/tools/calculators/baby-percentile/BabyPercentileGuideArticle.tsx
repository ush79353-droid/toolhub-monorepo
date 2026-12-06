import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BABY_PERCENTILE_FAQS } from './content';
import { WHO_BABY_SOURCE } from './calculation';

export function BabyPercentileGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Baby Percentile Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Estimate educational WHO growth percentiles for infants 0–24 months from
        optional weight, length/height, and head circumference. Results are not
        a diagnosis.
      </p>

      <h2
        id="who-indicators"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        WHO growth indicators
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-base">
        <li>
          <strong>Weight-for-age</strong> — compares body weight with the WHO
          reference for the same age and sex.
        </li>
        <li>
          <strong>Length/height-for-age</strong> — compares recumbent length (or
          height when length is unavailable) with the WHO reference.
        </li>
        <li>
          <strong>Head circumference-for-age</strong> — compares occipital–frontal
          head circumference with the WHO reference.
        </li>
      </ul>

      <h2
        id="who-lms"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        WHO LMS method
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {WHO_BABY_SOURCE} Each indicator uses sex-specific L, M, and S parameters
        by completed month, with linear LMS interpolation for fractional ages.
        z-scores use the WHO restricted tail beyond ±3 SD; percentiles are 100 ×
        Φ(z).
      </p>

      <h2
        id="age-range"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Age range
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        This tool supports 0–24 completed months only. Ages outside that window
        are rejected — they are not extrapolated.
      </p>

      <h2
        id="how-to-use"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Select sex, enter age in months, then fill any measurements you have.
        Example: 12-month girl at WHO median weight, length, and head size scores
        near the 50th percentile on each entered indicator.
      </p>

      <section id="baby-percentile-faq" className="mt-8 scroll-mt-24">
        <h2 className="text-lg font-bold tracking-tight text-accent sm:text-xl">
          Frequently asked questions
        </h2>
        <FAQAccordion items={BABY_PERCENTILE_FAQS} className="mt-4" />
      </section>
    </article>
  );
}