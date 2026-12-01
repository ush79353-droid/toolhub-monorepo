import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ISS_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function IssGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the Injury Severity Score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        ISS summarizes multiple injuries into a single 0–75 severity index used
        in trauma research and audit.
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How is ISS calculated?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE}
      </p>

      <h2
        id="ais"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Abbreviated Injury Scale regions
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Head/neck, face, chest, abdomen, extremities (including pelvis), and
        external. Enter the worst AIS grade in each region.
      </p>

      <div id="iss-faq" className="mt-8">
        <FAQAccordion faqs={[...ISS_FAQS]} />
      </div>
    </article>
  );
}
