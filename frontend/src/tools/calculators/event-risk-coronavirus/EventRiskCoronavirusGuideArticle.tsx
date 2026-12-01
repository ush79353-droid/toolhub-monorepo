import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EVENT_RISK_CORONAVIRUS_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function EventRiskCoronavirusGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        How dangerous are big events?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        During the COVID-19 era, planners asked how many attendees might already
        be infected when a crowd gathered. This page keeps a simple historical
        aggregate illustration of that question.
      </p>

      <h2
        id="how-built"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How did we build our event planning calculator?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Expected infected attendees = attendance × estimated local
        prevalence. The result is a fractional expectation, not an observed
        count, and it does not model onward transmission indoors or outdoors.
      </p>

      <h2
        id="stay-safer"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to stay safer in a crowd?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Layered protections (vaccination where available, ventilation, masking,
        distancing, and staying home when ill) reduce risk more than any single
        headcount estimate. Follow current public-health guidance for your area.
      </p>

      <div id="event-risk-faq" className="mt-8">
        <FAQAccordion faqs={[...EVENT_RISK_CORONAVIRUS_FAQS]} />
      </div>
    </article>
  );
}
