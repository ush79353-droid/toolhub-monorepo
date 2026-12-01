import { FAQAccordion } from '@/components/shared/FAQAccordion';
import Link from 'next/link';
import { SOFA_FAQS } from './content';

export function SofaScoreGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What is the SOFA score?
        </h2>
        <p>
          The Sequential (Sepsis-related) Organ Failure Assessment scores six
          organ systems from 0 to 4. It was published by Vincent et al. to
          describe organ dysfunction over time in critically ill patients and
          later became central to Sepsis-3 organ-dysfunction criteria.
        </p>
      </section>

      <section id="variables" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What variables are used?
        </h2>
        <p>
          Respiratory (PaO₂/FiO₂, with support required for scores 3–4),
          coagulation (platelets), liver (bilirubin), cardiovascular (MAP or
          vasopressor dose), CNS (GCS), and renal (creatinine or urine output —
          worse criterion). Bilirubin and creatinine labels show mg/dL with
          µmol/L equivalents (×17.1 and ×88.4).
        </p>
      </section>

      <section id="interpret" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          How to interpret SOFA
        </h2>
        <p>
          Higher totals reflect greater organ dysfunction. Mortality associations
          are published separately; this calculator reports the score only. For
          bedside screening see{' '}
          <Link
            href="/tools/qsofa-score-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            qSOFA
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/sepsis-calculator-sepsis-3-criteria"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Sepsis-3
          </Link>
          .
        </p>
      </section>

      <section id="sofa-faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQs</h2>
        <FAQAccordion items={[...SOFA_FAQS]} />
      </section>
    </div>
  );
}
