export function NafldFibrosisGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is NFS?</h2>
      <p>
        The NAFLD Fibrosis Score (Angulo et al., 2007) is a noninvasive index
        developed to help estimate the likelihood of advanced fibrosis in
        patients with nonalcoholic fatty liver disease. It is educational here
        and does not diagnose steatohepatitis or fibrosis stage.
      </p>

      <h2 id="formula">Formula</h2>
      <p>
        NFS = −1.675 + 0.037×age (years) + 0.094×BMI + 1.13×hyperglycemia +
        0.99×(AST/ALT) − 0.013×platelet count (×10⁹/L) − 0.66×albumin (g/dL).
        Hyperglycemia is 1 when IFG or diabetes is present.
      </p>

      <h2 id="interpretation">Interpretation</h2>
      <p>
        &lt; −1.455: low probability of advanced fibrosis; −1.455 to 0.676:
        indeterminate; &gt; 0.676: high probability. Confirm with clinical
        evaluation.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>
        See the FAQ accordion for calculation details, bands, and MASLD naming.
      </p>
    </article>
  );
}
