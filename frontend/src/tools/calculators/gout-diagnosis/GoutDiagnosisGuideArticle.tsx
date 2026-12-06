import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GOUT_DIAGNOSIS_FAQS } from './content';
import { DISCLAIMER, SOURCE_NOTE } from './calculation';

export function GoutDiagnosisGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What is the Janssens gout clinical score?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        {SOURCE_NOTE} It was developed for patients presenting with acute
        monoarthritis — a setting where clinicians must distinguish gout from
        other urgent causes while deciding on aspiration or empiric treatment.
      </p>

      <h2
        id="variables"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Seven variables and points
      </h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-foreground/90 sm:text-base">
        <li>Male sex — 2</li>
        <li>Previous patient-reported arthritis attack — 2</li>
        <li>Onset within one day — 0.5</li>
        <li>Joint redness — 1</li>
        <li>First metatarsophalangeal joint involved — 2.5</li>
        <li>Hypertension or at least one cardiovascular disease — 1.5</li>
        <li>Serum uric acid &gt;5.88 mg/dL (0.35 mmol/L) — 3.5</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        Points sum to a clinical score from 0 to 13. Half-points come only from
        the 24-hour onset item.
      </p>

      <h2
        id="interpretation"
        className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl"
      >
        Score groups and cohort prevalence
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
        In the original validation analysis, gout prevalence was about 2.2% for
        scores ≤4, 31.2% for scores &gt;4 and &lt;8, and 80.4% for scores ≥8.
        Some secondary summaries round the upper intermediate bound to 7.5; with
        half-point steps the published &lt;8 and ≤7.5 boundaries agree except at
        the single score 7.5 (intermediate under both). {DISCLAIMER}
      </p>

      <h2 id="faq" className="mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl">
        FAQ
      </h2>
      <FAQAccordion items={GOUT_DIAGNOSIS_FAQS} />
    </article>
  );
}