import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HSI_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function HsiGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Nicotine addiction
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Brief screening tools help estimate physical dependence from smoking
        patterns. HSI uses only two questions.
      </p>

      <h2
        id="what-is-hsi"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Heaviness of Smoking Index questionnaire - what is HSI?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="interpretation"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Heaviness of Smoking Index (HSI) interpretation
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Totals 0–1 are commonly labeled low, 2–3 moderate, and 4–6 high heaviness
        of smoking.
      </p>

      <h2
        id="hsi-calc"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        HSI calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Select time to first cigarette and daily cigarette count. The score
        appears after both answers are chosen.
      </p>

      <div id="hsi-faq" className="mt-8">
        <FAQAccordion faqs={[...HSI_FAQS]} />
      </div>
    </article>
  );
}
