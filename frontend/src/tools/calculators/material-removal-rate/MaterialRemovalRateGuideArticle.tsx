export function MaterialRemovalRateGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What Material Removal Rate Means</h2>
      <p>
        MRR is the volume of material removed per unit time. Higher MRR usually
        means faster roughing but more tool load and power demand.
      </p>
      <h2 id="formula">Process Formulas</h2>
      <p>
        Turning: Dp×Fr×Vc. Milling: Dp×Dr×Vf. Grooving: W×Fr×Vc. Drilling:
        D×Fr×Vc/4. Grinding: W×Dc×V. Convert mm³/min → mm³/s by dividing by 60.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
