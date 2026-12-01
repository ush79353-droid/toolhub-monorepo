import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BABY_EYE_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function BabyEyeColorGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Baby Eye Color Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Estimate educational brown, green, and blue probabilities for a child
        from each parent&apos;s eye color and assumed genotype mixture.
      </p>

      <h2
        id="model"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        3-allele Mendelian model
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Dominance order used here: brown &gt; green &gt; blue.
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How the probabilities are calculated
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        For every parental genotype pair, the four equally likely allele
        transmissions are enumerated and weighted by both genotype
        probabilities. Compatible genotype rows change with the selected
        phenotype. Default brown × brown heterozygous mixture yields 75% /
        18.75% / 6.25%.
      </p>

      <div id="baby-eye-faq" className="mt-8">
        <FAQAccordion faqs={[...BABY_EYE_FAQS]} />
      </div>
    </article>
  );
}
