export function RoadBaseGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Road base</h2>
      <p>
        Estimate gravel volume and tonnage for a compacted road-base layer,
        then price by tonne or by cubic metre in PKR.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Area = L×W. Volume = area×depth. Tonnes = volume×density/1000. Add
        compression % to the tonnage. Cost uses the selected price basis only.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni cubic-yard weight example.</p>
    </article>
  );
}
