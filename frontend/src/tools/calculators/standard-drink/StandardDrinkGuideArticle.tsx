import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { STANDARD_DRINK_FAQS } from './content';

export function StandardDrinkGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What is a standard drink?
        </h2>
        <p>
          A standard drink is a fixed mass of pure ethanol — about 14 g (0.6 fl
          oz) in US guidance, and 10 g in Australia and New Zealand — regardless
          of beverage volume or strength.
        </p>
      </section>

      <section id="how" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How to use this calculator
        </h2>
        <p>
          Enter counts for common servings, optional cocktails, and/or a custom
          volume and ABV. Ethanol grams = volume (mL) × ABV fraction × 0.789
          g/mL, then divide by the regional grams-per-drink constant.
        </p>
      </section>

      <section id="regions" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          USA/Canada vs Australia/NZ
        </h2>
        <p>
          USA/Canada mode uses 14 g with an explicit note that Canada’s official
          drink is 13.45 g. Australia/New Zealand mode uses 10 g.
        </p>
      </section>

      <section id="sd-faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQs</h2>
        <FAQAccordion items={[...STANDARD_DRINK_FAQS]} />
      </section>
    </div>
  );
}
