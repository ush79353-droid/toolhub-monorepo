import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DIABETES_RISK_FAQS } from './content';

export function DiabetesRiskGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Is This Risk Score?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This calculator applies the Stern et al. logistic model for estimated
          7.5-year diabetes risk using age, sex, ethnicity indicator, fasting
          glucose, blood pressure, HDL, BMI, and family history.
        </p>
      </section>

      <section id="formula" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Stern Model</h2>
        <div className="my-3 space-y-1 rounded-xl border border-border bg-brand-softTeal/40 p-4 font-mono text-xs text-accent sm:text-sm">
          <p>
            x = −13.415 + 0.028·age + 0.661·female + 0.412·Latin + 0.079·glucose
            + 0.018·SBP − 0.039·HDL + 0.070·BMI + 0.481·FH
          </p>
          <p>P = 1 / (1 + e^(−x))</p>
        </div>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Enter demographics, anthropometrics, and labs as listed.</li>
          <li>Read the estimated 7.5-year diabetes risk percent.</li>
          <li>Treat the result as educational population context only.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...DIABETES_RISK_FAQS]} />
      </section>
    </article>
  );
}
