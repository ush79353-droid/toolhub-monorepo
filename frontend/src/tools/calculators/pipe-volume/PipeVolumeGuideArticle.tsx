export function PipeVolumeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Pipe volume</h2>
      <p>
        Estimate the internal liquid capacity of a straight pipe from inner
        diameter and length, then convert to liquid mass with density.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        V = π (d/2)² L. Convert cm³ to litres by dividing by 1000. Mass =
        volume(m³) × density (water default 997 kg/m³).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 15 cm × 6 m example.</p>
    </article>
  );
}
