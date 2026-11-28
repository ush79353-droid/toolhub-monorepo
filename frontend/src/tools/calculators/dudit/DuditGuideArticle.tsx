import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DUDIT_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function DuditGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        DUDIT Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Screen for possible drug-related problems with the 11-item Drug Use
        Disorders Identification Test. Educational use only.
      </p>

      <h2
        id="what"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What is the DUDIT?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How does the DUDIT calculator work?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Answer all eleven items. Items 1–9 contribute 0–4 points; items 10–11
        contribute 0, 2, or 4. Sum is 0–44. Preliminary general-population cuts:
        ≥6 (men), ≥2 (women); ≥25 either sex suggests probable dependence.
      </p>

      <div id="dudit-faq" className="mt-8">
        <FAQAccordion faqs={[...DUDIT_FAQS]} />
      </div>
    </article>
  );
}
