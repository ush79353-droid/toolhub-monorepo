import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SWISS_CHEESE_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function CoronavirusSwissCheeseGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Coronavirus Protection — Swiss Cheese Model
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Explore how complementary protections for you and another person stack
        like Swiss-cheese slices. Educational illustration only.
      </p>

      <h2
        id="model"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Swiss cheese model explained
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Each layer has holes; stacking layers makes those holes
        less likely to line up.
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How this explainer works
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Toggle mask, hand hygiene, eye protection (you only), the other
        person&apos;s mask/hands, and distance (&lt;6 ft vs &gt;6 ft). Feedback
        and the labeled layers list update qualitatively — no numeric infection
        probability.
      </p>

      <div id="swiss-cheese-faq" className="mt-8">
        <FAQAccordion faqs={[...SWISS_CHEESE_FAQS]} />
      </div>
    </article>
  );
}
