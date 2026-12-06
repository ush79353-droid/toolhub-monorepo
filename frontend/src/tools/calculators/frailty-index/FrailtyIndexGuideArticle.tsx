import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, SOURCE_NOTE } from './calculation';
import { FRAILTY_INDEX_FAQS } from './content';

export function FrailtyIndexGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the frailty index?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        The frailty index (FI) summarizes how many health deficits a person has
        relative to how many were measured — a cumulative deficit model linked to
        greater vulnerability to stressors with age. It is widely used in
        geriatric research and differs from bedside pictorial scales or physical
        phenotypes.
      </p>

      <h2
        id="formula"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Formula
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} In words:{' '}
        <strong>FI = health deficits present ÷ health deficits measured</strong>
        , producing a proportion between 0 and 1. You may also express FI as a
        percentage (FI × 100). A common teaching example is 5 present of 40
        measured → 0.125 (12.5%). {DISCLAIMER}
      </p>

      <h2
        id="other-methods"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Other frailty assessment methods
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        The Clinical Frailty Scale (Rockwood et al.) uses nine descriptive
        stages with simple illustrations. Fried&apos;s frailty phenotype combines
        weight loss, exhaustion, low activity, slowness, and weakness.
        Deficit-accumulation indexes are complementary — choose the instrument
        that matches your clinical or research question.
      </p>

      <h2 id="faq" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        FAQ
      </h2>
      <FAQAccordion items={FRAILTY_INDEX_FAQS} />
    </article>
  );
}