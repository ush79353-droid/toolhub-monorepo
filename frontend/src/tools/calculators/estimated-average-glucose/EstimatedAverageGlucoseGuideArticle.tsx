export function EstimatedAverageGlucoseGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What Is Estimated Average Glucose?
        </h2>
        <p className="text-muted-foreground">
          Estimated average glucose (eAG) expresses HbA1c as an average glucose
          value over roughly the prior two to three months. It helps compare
          lab HbA1c results with familiar daily glucose units. Educational use
          only — not a diagnosis.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">ADAG Formula</h2>
        <p className="text-muted-foreground">
          From the ADAG study and ADA professional calculator:{' '}
          <span className="font-medium text-accent">
            eAG (mg/dL) = 28.7 × HbA1c(%) − 46.7
          </span>
          . Inverse:{' '}
          <span className="font-medium text-accent">
            HbA1c(%) = (eAG + 46.7) / 28.7
          </span>
          . mmol/L uses ÷ 18.0182 from mg/dL.
        </p>
      </section>

      <section id="ranges" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">ADA Ranges</h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>HbA1c &lt; 5.7%: normal range</li>
          <li>5.7–6.4%: prediabetes range</li>
          <li>≥ 6.5%: diabetes range</li>
        </ul>
        <p className="text-muted-foreground">
          Bands are diagnostic cut-points for HbA1c, shown for education — not a
          personal diagnosis.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Optionally answer the diabetes context question (copy only).</li>
          <li>Enter HbA1c % or estimated average glucose.</li>
          <li>Switch mg/dL ↔ mmol/L; the physical amount is preserved.</li>
          <li>Reload calculator to clear fields.</li>
        </ol>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          See the FAQ list below the calculator for eAG vs fingerstick and the
          diabetes question.
        </p>
      </section>
    </div>
  );
}
