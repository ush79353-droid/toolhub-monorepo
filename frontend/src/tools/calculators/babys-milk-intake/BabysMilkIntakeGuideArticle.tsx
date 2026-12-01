import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BABYS_MILK_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function BabysMilkIntakeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Baby&apos;s Milk Intake Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Estimate educational daily milk need from age band and weight, then
        divide by feedings for volume per feed.
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to calculate milk intake
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Daily milk (mL) = age-band factor (mL/kg/day) × weight (kg). Milk per
        feeding = daily milk ÷ number of feedings. Example: 600 mL over 8 feeds
        → 75 mL per feed.
      </p>

      <h2
        id="chart"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Age-band chart
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <div id="babys-milk-faq" className="mt-8">
        <FAQAccordion faqs={[...BABYS_MILK_FAQS]} />
      </div>
    </article>
  );
}
