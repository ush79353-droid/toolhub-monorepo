import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COVID_VAX_PROD_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';
import { ARCHIVE_NOTICE } from './types';

export function Covid19VaccineProductionGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        COVID-19 Vaccine Production Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        This page preserves an archived article about early COVID-19 vaccine
        manufacturing and supply. Live production calculators are no longer
        applicable.
      </p>

      <h2
        id="archive"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Why this calculator is archived
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {ARCHIVE_NOTICE}
      </p>

      <h2
        id="context"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Historical manufacturing context
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <div id="covid-vax-prod-faq" className="mt-8">
        <FAQAccordion faqs={[...COVID_VAX_PROD_FAQS]} />
      </div>
    </article>
  );
}
