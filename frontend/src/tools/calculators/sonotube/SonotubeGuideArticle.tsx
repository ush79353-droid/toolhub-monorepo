export function SonotubeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Concrete for Sonotubes?</h2>
      <p>
        Estimate cylindrical form volume and either premixed bag count or a
        simple 1:2:3 mix split. Educational only — not footing design.
      </p>
      <h2 id="formula">Volume and Bags</h2>
      <p>
        Volume = π × (d/2)² × height × quantity. Apply wastage to volume. For
        premixed bags, mass = volume × density and bags = ceil(mass / bag size).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 12″ worked example.</p>
    </article>
  );
}
