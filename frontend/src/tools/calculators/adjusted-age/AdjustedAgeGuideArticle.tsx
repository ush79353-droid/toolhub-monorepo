import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ADJUSTED_AGE_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function AdjustedAgeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Adjusted Age Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Calculate the corrected age of a baby born preterm (commonly before 37
        weeks) using gestational age at birth or the estimated due date, then
        see chronological age and adjusted 18- and 22-month milestone dates.
      </p>

      <h2
        id="why"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Why do we need the adjusted age calculator for prematurity?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Using chronological age alone can understate development after preterm
        birth. Age adjustment for prematurity is recommended by pediatric and
        obstetric guidance organizations until about 24 months adjusted age.
      </p>

      <h2
        id="how-to"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use the adjusted age calculator?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Enter today&apos;s date and the birth date, choose gestational age
        (weeks + 0–6 days) or due date, and read chronological age plus the
        adjusted milestone dates.
      </p>

      <h2
        id="how-calc"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to calculate the preemie adjusted age?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <div id="adjusted-age-faq" className="mt-8">
        <FAQAccordion faqs={[...ADJUSTED_AGE_FAQS]} />
      </div>
    </article>
  );
}
