import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { APACHE_II_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function ApacheIiGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        APACHE II Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Compute an educational APACHE II score from patient characteristics,
        examination findings, and laboratory values using the original Knaus
        tables.
      </p>

      <h2
        id="what"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What is the APACHE II score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Points sum acute physiology (including 15−GCS), age, and
        chronic health (2 elective / 5 non-operative or emergency when severe
        organ insufficiency is present).
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to calculate APACHE II score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Enter worst first-24-hour values. Switch oxygenation to A–a gradient when
        FiO₂ ≥50%. Acute renal failure doubles creatinine points. Results appear
        only when required fields are complete.
      </p>

      <div id="apache-ii-faq" className="mt-8">
        <FAQAccordion faqs={[...APACHE_II_FAQS]} />
      </div>
    </article>
  );
}
