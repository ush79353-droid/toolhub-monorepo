export function FireFlowGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Fire Flow</h2>
      <p>
        Estimate required fire flow with the National Fire Academy or Iowa State
        University methods. This is an educational planning estimate only.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        NFA: (L×W/3)×floors. ISU: (L×W×H)/100. Multiply by involvement fraction
        and by (1 + 0.25 × exposures). Results convert GPM to m³/min.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 20×20 ft example.</p>
    </article>
  );
}
