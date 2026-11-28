import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DENVER_HIV_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function DenverHivRiskScoreGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Denver HIV Risk Score Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Estimate an educational Denver HIV Risk Score from age, sex, sexual
        practice, other risk factors, and optional race/ethnicity.
      </p>

      <h2
        id="why"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Why use the Denver HIV Risk Score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How the score is calculated
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Sum published points (including negative weights for vaginal intercourse
        and past HIV testing). Map the total to screening-prevalence bands
        (&lt;20, 20–29, 30–39, 40–49, ≥50). Example fixture: 37 → moderate →
        0.99%.
      </p>

      <div id="denver-hiv-faq" className="mt-8">
        <FAQAccordion faqs={[...DENVER_HIV_FAQS]} />
      </div>
    </article>
  );
}
