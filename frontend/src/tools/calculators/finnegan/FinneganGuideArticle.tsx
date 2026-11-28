import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FINNEGAN_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function FinneganGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the neonatal abstinence syndrome scoring system for?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Neonatal abstinence syndrome (NAS) describes withdrawal signs after
        prenatal opioid or other drug exposure. Scoring systems help standardize
        serial bedside assessments.
      </p>

      <h2
        id="management"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Baby withdrawal score use and management
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Score behavior since the last assessment; the infant should be awake and
        calm when possible. Initial scoring is often within the first two hours
        of life, then typically every 4 hours (or every 2 hours when scores are
        elevated per local protocol).
      </p>

      <h2
        id="how-to-use"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use the Finnegan score calculator?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Complete CNS, metabolic/vasomotor/respiratory, and GI
        items. Mutually exclusive groups pick one severity; checkboxes add
        independent findings.
      </p>

      <h2
        id="interpretation"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Finnegan score interpretation
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        A single total does not start medication. Serial scores and clinical
        context guide care.
      </p>

      <h2
        id="treatment"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Neonatal abstinence syndrome treatment
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Supportive measures (swaddling, quiet environment, feeding support) come
        first. Pharmacotherapy, when used, follows institutional protocols.
      </p>

      <div id="finnegan-faq" className="mt-8">
        <FAQAccordion faqs={[...FINNEGAN_FAQS]} />
      </div>
    </article>
  );
}
