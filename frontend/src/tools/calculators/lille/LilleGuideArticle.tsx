export function LilleGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is the Lille Score?</h2>
      <p>
        The Lille model (Louvet et al., Hepatology 2007) estimates prognosis for
        severe alcohol-associated hepatitis treated with corticosteroids, using
        baseline labs and the change in bilirubin from day 0 to day 7. This page
        is educational only.
      </p>

      <h2 id="formula">Formula</h2>
      <p>
        R = 3.19 − 0.101×age + 0.147×albumin (g/L) + 0.0165×(bilirubin day 0 −
        bilirubin day 7 in µmol/L) − 0.206×renal insufficiency −
        0.0065×bilirubin day 0 − 0.0096×PT (seconds). Lille score =
        exp(−R)/(1+exp(−R)). Renal insufficiency is 1 when creatinine &gt;1.3
        mg/dL.
      </p>

      <h2 id="interpretation">Interpretation</h2>
      <p>
        Scores ≥0.45 are frequently discussed as predicting poorer corticosteroid
        response in the study population. Do not use this number alone to start,
        stop, or change therapy.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>
        See the FAQ accordion for calculation details, the 0.45 cutoff, and
        population limits.
      </p>
    </article>
  );
}
