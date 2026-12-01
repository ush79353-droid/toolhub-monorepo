import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { VISION_2020_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function Vision2020GuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        20/20 Vision Calculator for 2020
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Around 2.2 billion people worldwide live with some form of vision
        impairment, and nearly half of cases may be preventable. This
        educational calculator follows the CONSTANCES cohort lifestyle model
        used by the Omni “20/20 Vision Calculator for 2020”: activity, a
        Mediterranean-style diet score, smoking pack-years, and heavy alcohol
        patterns.
      </p>

      <h2
        id="what-2020"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        20/20 vision? What does that even mean?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        20/20 on a Snellen chart means reading the reference optotype at 20
        feet. CONSTANCES defined visual impairment as presenting acuity worse
        than 20/40 in the better eye. The chart artwork here is explanatory
        only — this tool does not measure acuity.
      </p>

      <h2
        id="how-to"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Use of the calculator - a short guide
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Activity combines work (1–3) with an outside-work bucket
        from household, walking/cycling, and sport answers. Diet sums the seven
        food-group tokens (healthy when ≥ 31.5). Heavy smoking is ≥20
        pack-years. Heavy alcohol adds a further point using sex-specific
        weekly bands.
      </p>

      <h2
        id="limits"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Limits
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Results are educational lifestyle flags from a French adult cohort
        model. They do not replace optometry or ophthalmology care, account for
        genetics, diabetes, or blood pressure, or predict individual vision
        outcomes.
      </p>

      <div id="vision-2020-faq" className="mt-8">
        <FAQAccordion faqs={[...VISION_2020_FAQS]} />
      </div>
    </article>
  );
}
