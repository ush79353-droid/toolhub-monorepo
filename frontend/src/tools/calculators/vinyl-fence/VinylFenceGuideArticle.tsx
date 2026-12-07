export function VinylFenceGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Prefab Vinyl Fence Parts</h2>
      <p>
        Estimate interlocking columns, panels, and tie beams for a straight
        prefab vinyl fence run.
      </p>
      <h2 id="formula">Spans, Layers, and Counts</h2>
      <p>
        Span length = panel length + column width. Spans = ceil((fence length −
        column width) / span length). Layers = ceil(fence height / panel
        height). Columns = spans + 1, panels = spans × layers, tie beams =
        spans.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for a 10 m worked example.</p>
    </article>
  );
}
