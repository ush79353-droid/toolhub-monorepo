import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GCS_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function GcsGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the Glasgow Coma Scale?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        The GCS estimates level of consciousness from eye, verbal, and motor
        responses. {SOURCE_NOTE}
      </p>

      <h2
        id="when"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        When to use the GCS
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Use for serial bedside monitoring in trauma and acute neurologic care.
        Document component scores, not only the total.
      </p>

      <h2
        id="how-to-use"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to use the Glasgow Coma Scale calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Choose eye (1–4), verbal (1–5), and motor (1–6). The total sums only when
        all three are numeric. Use NT when a component cannot be tested.
      </p>

      <h2
        id="interpretation"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Interpretation of GCS score
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Common teaching bands: 13–15 mild, 9–12 moderate, ≤8 severe. Always
        interpret with vital signs and clinical context.
      </p>

      <h2
        id="controversy"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Controversy surrounding the GCS
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Inter-rater variability and intubation/aphasia limits exist; reporting
        E/V/M separately improves communication.
      </p>

      <div id="gcs-faq" className="mt-8">
        <FAQAccordion faqs={[...GCS_FAQS]} />
      </div>
    </article>
  );
}
