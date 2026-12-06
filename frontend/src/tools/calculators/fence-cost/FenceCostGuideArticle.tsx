export function FenceCostGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Fence Material Cost</h2>
      <p>
        Build a material takeoff from fence length, spacing, height, rails, and
        pickets, then multiply by unit prices including concrete footings.
      </p>
      <h2 id="formula">Quantity × Price</h2>
      <p>
        Layout counts match the Fence Calculator. Cuboid footing concrete per
        post = 8×width×thickness×(post length/3). Total = posts×price +
        rails×price + pickets×price + concrete volume×price.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the worked $70 example.</p>
    </article>
  );
}
