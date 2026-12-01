import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HAND_SANITIZER_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function HandSanitizerCoronavirusGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Why hand sanitizers?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Alcohol-based sanitizer (≥60% alcohol) is a backup when soap and water
        are unavailable. This page keeps a COVID-era inventory planner.
      </p>

      <h2
        id="how-much"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How much hand sanitizer do I need?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="when"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        When should I use it?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        After touching shared surfaces or before eating when soap is unavailable.
        Wash with soap when hands are visibly dirty or greasy.
      </p>

      <h2
        id="how-to-use"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How should we use it?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Use enough product to cover all hand surfaces (planning constant ≥3 mL)
        and rub until dry (~30 seconds).
      </p>

      <h2
        id="diy"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        DIY hand sanitizer
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Prefer commercial products with verified alcohol content. Homemade mixes
        can miss concentration targets and are not covered by this planner.
      </p>

      <div id="hand-sanitizer-faq" className="mt-8">
        <FAQAccordion faqs={[...HAND_SANITIZER_FAQS]} />
      </div>
    </article>
  );
}
