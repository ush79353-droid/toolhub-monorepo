export function DiyShedCostGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">DIY Shed Cost Estimate</h2>
      <p>
        Size a flat, slanted, or gable shed from width, length, wall height, roof
        rise, and overhang, then multiply areas by material unit prices.
      </p>
      <h2 id="formula">Floor, Wall, and Roof Formulas</h2>
      <p>
        Floor Af = L×W. Walls Aw = 2(L+W)H + (W×R×c) with c=0 flat and c=1
        slanted/gable. Rafter span S uses the Omni Pythagorean expression with
        overhang; roof Ar = S×t×(L+2O) where t=2 for gable roofs and t=1
        otherwise. Total cost = Af·Pf + Aw·Pw + Ar·Pr.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the worked slanted-roof sample.</p>
    </article>
  );
}
