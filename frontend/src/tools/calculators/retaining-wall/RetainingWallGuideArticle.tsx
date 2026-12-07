export function RetainingWallGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Many Retaining Wall Blocks?</h2>
      <p>
        Estimate wall and optional cap blocks plus gravel backfill volume and
        weight for a rectangular retaining wall. PKR prices are denomination
        labels only.
      </p>
      <h2 id="formula">Blocks, Cap, and Backfill</h2>
      <p>
        Rows = ceil(wall height / block height), columns = ceil(wall length /
        block length). Without a cap, blocks = rows × columns. With a cap,
        wall blocks = columns × (rows − 1) and caps = columns. Backfill volume
        = thickness × length × height; mass uses gravel density 1346 kg/m³.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni metric worked example.</p>
    </article>
  );
}
