import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ALVARADO_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function AlvaradoScoreGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Alvarado Score Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Estimate an educational Alvarado appendicitis score from clinical signs,
        symptoms, and laboratory findings. This is not a surgical decision tool.
      </p>

      <h2
        id="what"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What is the Alvarado score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Common educational bands: ≤4 unlikely, 5–6 compatible,
        7–8 probable, 9–10 highly suggestive.
      </p>

      <h2
        id="mantrels"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        MANTRELS components
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Migration 1, Anorexia 1, Nausea/vomiting 1, Tenderness (RLQ) 2, Rebound
        1, Elevated temperature 1, Leukocytosis 2, Left Shift 1.
      </p>

      <div id="alvarado-faq" className="mt-8">
        <FAQAccordion faqs={[...ALVARADO_FAQS]} />
      </div>
    </article>
  );
}
