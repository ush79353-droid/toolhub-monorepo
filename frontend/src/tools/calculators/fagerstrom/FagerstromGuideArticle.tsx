import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FAGERSTROM_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function FagerstromGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the Fagerstrom Test for Nicotine Dependence (FTND)?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        The FTND assesses intensity of physical nicotine dependence from smoking
        patterns. It revises Karl-Olov Fagerström&apos;s earlier tolerance
        questionnaire (Heatherton et al., 1991).
      </p>

      <h2
        id="scoring"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Fagerstrom Test for Nicotine Dependence - scoring
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Six items sum to 0–10. Time to first cigarette and
        cigarettes per day use 0–3 scales; the other four items are 0/1.
      </p>

      <h2
        id="how-to-use"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use Fagerstrom Test for Nicotine Dependence Calculator?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Confirm you currently smoke, answer each item, and read the total score
        with its dependence band. Related tools include the Heaviness of Smoking
        Index (HSI).
      </p>

      <div id="fagerstrom-faq" className="mt-8">
        <FAQAccordion faqs={[...FAGERSTROM_FAQS]} />
      </div>
    </article>
  );
}
