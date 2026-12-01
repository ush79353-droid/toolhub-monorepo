import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BABY_FORMULA_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function BabyFormulaGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Baby Formula Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Estimate an educational 24-hour formula volume, feeding frequency, and
        volume per feed from age and weight. Feed responsively; this is not a
        prescription.
      </p>

      <h2
        id="charts"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Feeding charts
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Bands: 1–4 days 30–60 mL/kg; then 150 / 120 / 100 mL/kg
        across later infant age bands through 12 months.
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use this calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Enter age (months or days) and weight (kg or lb). Example: 2 months and
        5 kg → 750 mL/day at 150 mL/kg/day.
      </p>

      <div id="baby-formula-faq" className="mt-8">
        <FAQAccordion faqs={[...BABY_FORMULA_FAQS]} />
      </div>
    </article>
  );
}
