import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ETG_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function EtgGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        EtG Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Learn what urinary ethyl glucuronide (EtG) means on alcohol tests. This
        page does not invent a predictive drinks→urine EtG model.
      </p>

      <h2
        id="what"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What is EtG on a drug test?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="why-unavailable"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Why estimates are unavailable
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Without validated public coefficients for peak urinary EtG from standard
        drinks, sex, and weight, numeric “current EtG” and clearance clocks
        would be fabricated. Assay cutoffs (e.g., 500 ng/mL) are lab-defined;
        “time to zero” is not a finite pharmacokinetic endpoint.
      </p>

      <div id="etg-faq" className="mt-8">
        <FAQAccordion faqs={[...ETG_FAQS]} />
      </div>
    </article>
  );
}
