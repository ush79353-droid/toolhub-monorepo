export function PipeWeightGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Calculate Pipe Weight</h2>
      <p>
        Enter outer diameter and wall thickness (or inner diameter), length, and
        material density. The calculator returns volume, kg/m, and weight.
      </p>
      <h2 id="formula">Hollow Cylinder Formulas</h2>
      <p>
        Di = Do − 2t. V = (π/4)(Do² − Di²)L. W = V × ρ. Linear density = W / L.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for a short summary.</p>
    </article>
  );
}
