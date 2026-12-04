import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { A1C_HEMOGLOBIN_FAQS } from './content';

export function A1cHemoglobinGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">What Is A1c?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Hemoglobin A1c (HbA1c) reflects the fraction of glycated hemoglobin and
          summarizes average blood glucose over roughly the previous two to three
          months. Laboratories report it as a percentage (NGSP/% units) in many
          regions.
        </p>
      </section>

      <section id="formula" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate A1c to Average Blood Sugar
        </h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>eAG (mg/dL) = 28.7 × A1c (%) − 46.7</p>
          <p>A1c (%) = (eAG mg/dL + 46.7) / 28.7</p>
          <p>mmol/L = mg/dL ÷ 18.0182</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Coefficients come from the ADAG study as used by the American Diabetes
          Association professional glucose calculator. Example: A1c 7% ≈ 154
          mg/dL.
        </p>
      </section>

      <section id="ranges" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Normal A1c Range</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Normal: &lt; 5.7%</li>
          <li>Prediabetes: 5.7% – 6.4%</li>
          <li>Diabetes: ≥ 6.5%</li>
        </ul>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          These ADA diagnostic cut-points are for education on this page — not a
          substitute for clinical diagnosis.
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Enter HbA1c (%) or average blood sugar — the other field updates.</li>
          <li>Switch mg/dL ↔ mmol/L; the underlying glucose amount is preserved.</li>
          <li>Read the ADA category band for the current A1c.</li>
          <li>Use Reload calculator to clear fields.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...A1C_HEMOGLOBIN_FAQS]} />
      </section>
    </article>
  );
}
