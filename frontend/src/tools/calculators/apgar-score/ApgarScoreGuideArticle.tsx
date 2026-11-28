import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { APGAR_FAQS } from './content';
import { SOURCE_NOTE } from './calculation';

export function ApgarScoreGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        APGAR Score Calculator
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Summarize an infant&apos;s condition after birth or response to
        resuscitation with the classic 0–10 APGAR score. Educational use only.
      </p>

      <h2
        id="what"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What is the APGAR score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} Common educational bands: 0–3 low, 4–6 moderately
        abnormal, 7–10 reassuring.
      </p>

      <h2
        id="stand-for"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        What does APGAR stand for?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Appearance (skin color), Pulse (heart rate), Grimace (reflex
        irritability), Activity (muscle tone), and Respiration.
      </p>

      <h2
        id="how"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        How to calculate the APGAR score
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Assign 0, 1, or 2 points to each of the five findings, then sum. Heart
        rate uses the primary standard: absent = 0, &lt;100 bpm = 1, ≥100 bpm =
        2.
      </p>

      <div id="apgar-faq" className="mt-8">
        <FAQAccordion faqs={[...APGAR_FAQS]} />
      </div>
    </article>
  );
}
