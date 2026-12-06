export function CarpetGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Carpet Calculator Does</h2>
      <p>
        Estimate carpet area for common shapes, then multiply by a price per
        unit area (formatted in PKR) to get an educational cost figure.
      </p>
      <h2 id="formula">How Area and Cost Are Calculated</h2>
      <p>
        Rectangle = length × width. Circle = π r². Ellipse = π × A × B (Omni
        semi-axes). Regular pentagon and hexagon use the standard side-length
        area formulas. Cost = area × price per unit area. Formulas match the
        Omni Calculator carpet worksheet.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
