export function HoleVolumeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Hole volume</h2>
      <p>
        Compute circular (cylinder) and rectangular excavation volumes, then
        scale a single hole by post count and waste for concrete fill.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Circular: V = π r² h. Rectangular: V = L × W × h. Concrete = V × (1 +
        waste%) × posts. Enter dimensions in centimetres; results are in cubic
        metres.
      </p>
    </article>
  );
}

