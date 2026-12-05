export function FssGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          What Is the Fatigue Severity Scale?
        </h2>
        <p className="text-muted-foreground">
          The Fatigue Severity Scale (FSS; Krupp et al., 1989) is a nine-item
          self-report questionnaire about fatigue over the past week. Higher
          scores indicate greater fatigue impact. Educational screening aid
          only — not a clinical diagnosis.
        </p>
      </section>

      <section id="scoring" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Scoring</h2>
        <p className="text-muted-foreground">
          Each item is scored from 1 (strongly disagree) to 7 (strongly agree).
          The standard global score is the mean of the nine ratings (range
          1–7). The optional total sum ranges from 9 to 63.
        </p>
      </section>

      <section id="threshold" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Threshold Context
        </h2>
        <p className="text-muted-foreground">
          Literature often cites mean ≥ 4 as a cut-off for clinically
          significant fatigue in studied groups; healthy adults may average near
          ~2.3. Thresholds vary by population — discuss persistent fatigue with
          a clinician.
        </p>
      </section>

      <section id="how-to" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to Use</h2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Rate each of the nine statements for the past week.</li>
          <li>Leave no item on Select.</li>
          <li>Read the mean, total, and educational threshold note.</li>
          <li>Reload calculator to start over.</li>
        </ol>
      </section>

      <section id="faq" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
        <p className="text-muted-foreground">
          Scoring and threshold questions are listed in the FAQ section below.
        </p>
      </section>
    </div>
  );
}
