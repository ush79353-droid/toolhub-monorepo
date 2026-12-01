import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { INCIDENCE_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function IncidenceRateGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Incidence definition & morbidity definition
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Incidence counts new cases of a condition in a population over a defined
        period. Morbidity broadly describes disease occurrence in a population.
      </p>

      <h2
        id="formula"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Incidence rate formula: How to calculate incidence rate
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Scaled rate = (new cases / population at risk) × K.
      </p>

      <h2
        id="epidemiology"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What is epidemiology?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Epidemiology studies how often diseases occur in groups and why —
        informing public health, not individual diagnoses.
      </p>

      <h2
        id="calculator"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Incidence rate calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Enter new cases and population at risk, choose a per-K scale, and
        optionally rescale expected cases to another population size.
      </p>

      <h2
        id="example"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What is incidence rate? An example.
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        10 new cases among 10,000 people, expressed per 100,000, equals 100.
      </p>

      <div id="incidence-faq" className="mt-8">
        <FAQAccordion faqs={[...INCIDENCE_FAQS]} />
      </div>
    </article>
  );
}
