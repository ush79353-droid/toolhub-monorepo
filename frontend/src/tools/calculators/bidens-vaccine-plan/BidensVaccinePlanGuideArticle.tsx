import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BIDENS_VACCINE_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';
import { ARCHIVE_NOTICE } from './types';

export function BidensVaccinePlanGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Biden&apos;s Vaccine Plan Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        This page preserves an archived U.S. COVID-19 vaccination-plan article.
        Live manufacturing and coverage calculators from the early rollout are
        no longer applicable.
      </p>

      <h2
        id="archive"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Why this calculator is archived
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {ARCHIVE_NOTICE}
      </p>

      <h2
        id="context"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Historical U.S. vaccination goals
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Public communications in 2021 emphasized rapid
        manufacturing and adult first-dose coverage (commonly framed around
        ≥70% of adults with at least one dose around Independence Day), after
        the early “100 million shots in 100 days” ramp.
      </p>

      <div id="bidens-vaccine-faq" className="mt-8">
        <FAQAccordion faqs={[...BIDENS_VACCINE_FAQS]} />
      </div>
    </article>
  );
}
