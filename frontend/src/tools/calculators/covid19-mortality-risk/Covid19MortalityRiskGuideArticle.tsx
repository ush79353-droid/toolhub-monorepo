import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COVID_MORT_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function Covid19MortalityRiskGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        COVID-19 Mortality Risk Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Explore published marginal case-fatality proportions from an early China
        CDC confirmed-case report. Educational history only.
      </p>

      <h2
        id="source"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        China CDC February 2020 cohort
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="cfr"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How CFR is shown
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Charts and tables show one stratum at a time (age, sex, or
        comorbidity). Values are not multiplied together into a single personal
        risk score.
      </p>

      <div id="covid-mort-faq" className="mt-8">
        <FAQAccordion faqs={[...COVID_MORT_FAQS]} />
      </div>
    </article>
  );
}
