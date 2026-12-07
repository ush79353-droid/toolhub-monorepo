export function LitersPerMinuteGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Liters per minute</h2>
      <p>
        Compute liquid volumetric flow in L/min from collected volume and time,
        or from pipe cross-section and mean velocity.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Q = V/t with V in litres and t in minutes. Alternatively Q = A×v where A
        is in mm² and v in m/s, using the factor 0.06 L/min per mm²·m/s.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the area×velocity conversion factor.</p>
    </article>
  );
}
