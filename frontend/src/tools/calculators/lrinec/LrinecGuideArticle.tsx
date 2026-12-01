import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LRINEC_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function LrinecGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the LRINEC score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        LRINEC combines six laboratory values to stratify risk of necrotizing
        fasciitis versus other soft-tissue infections in the original Wong
        derivation.
      </p>

      <h2
        id="scoring"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        LRINEC laboratory bands
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="limits"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Limitations and rule-out sensitivity
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Later studies report imperfect sensitivity. A low score must not delay
        surgical exploration when clinical concern is high.
      </p>

      <div id="lrinec-faq" className="mt-8">
        <FAQAccordion faqs={[...LRINEC_FAQS]} />
      </div>
    </article>
  );
}
