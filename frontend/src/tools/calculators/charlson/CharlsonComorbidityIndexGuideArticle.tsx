import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CHARLSON_FAQS } from './content';
import { DISCLAIMER, SOURCE_NOTE } from './calculation';

export function CharlsonComorbidityIndexGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the Charlson Comorbidity Index?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        The CCI summarizes chronic illness burden with weighted diagnoses. It is
        widely used in research and epidemiology to adjust for baseline health —
        not to replace clinical judgment at the bedside.
      </p>

      <h2
        id="scoring"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Scoring and age adjustment
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Patients under 50 receive no age points; bands at 50–59,
        60–69, 70–79, and 80+ add 1–4 points respectively. Diabetes,
        liver disease, and malignancy use graded weights; most other conditions
        are yes/no at the weights listed in the calculator.
      </p>

      <h2
        id="survival"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        10-year survival formula
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Teaching references often display estimated 10-year survival as S₁₀ =
        0.983<sup>exp(0.9×CCI)</sup>. A score of 0 yields about 98.3% (shown as
        98% when rounded). {DISCLAIMER}
      </p>

      <h2 id="faq" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        FAQ
      </h2>
      <FAQAccordion items={CHARLSON_FAQS} />
    </article>
  );
}