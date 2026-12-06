export function ApriGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is APRI?</h2>
      <p>
        The AST to Platelet Ratio Index (APRI) is a simple blood-based score used
        as a noninvasive aid when discussing hepatic fibrosis risk, especially in
        chronic hepatitis C cohorts studied in the original derivation and later
        meta-analyses. It is educational here and is not a diagnosis.
      </p>

      <h2 id="formula">Formula</h2>
      <p>
        APRI = ((AST ÷ AST ULN) ÷ platelet count ×10⁹/L) × 100. Wai et al.
        (Hepatology 2003) introduced the index; later reviews (including Lin et
        al.) summarize accuracy for fibrosis stages across studies. Always use
        the laboratory&apos;s own AST upper limit of normal.
      </p>

      <h2 id="interpretation">Interpretation</h2>
      <p>
        Published thresholds differ by endpoint (significant fibrosis, severe
        fibrosis, cirrhosis) and by population. Figures such as 0.7, 1.0, and
        2.0 appear in secondary calculators and meta-analytic summaries with
        different sensitivity/specificity pairs. Treat them as reference
        context, not universal cutoffs for clinical action.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>
        See the FAQ accordion for calculation details, threshold caveats, and
        biopsy-related limits.
      </p>
    </article>
  );
}
