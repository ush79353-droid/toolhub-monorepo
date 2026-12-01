import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ICH_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function IchScoreGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        ICH medical abbreviation
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        ICH means intracerebral hemorrhage — bleeding within the brain
        parenchyma.
      </p>

      <h2
        id="causes"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Intracerebral hemorrhage causes
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Hypertension, amyloid angiopathy, vascular malformations, trauma, and
        coagulopathy are among common contributors. Clinical evaluation is
        required.
      </p>

      <h2
        id="calculator"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        ICH score calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="survival"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Brain hemorrhage survival rate in practice
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Published cohort mortality tables are historical averages. Individual
        outcomes depend on care, comorbidities, and many factors beyond this
        five-item score.
      </p>

      <div id="ich-faq" className="mt-8">
        <FAQAccordion faqs={[...ICH_FAQS]} />
      </div>
    </article>
  );
}
