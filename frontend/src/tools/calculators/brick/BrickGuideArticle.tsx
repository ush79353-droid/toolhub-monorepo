export function BrickGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Brick Calculator Does</h2>
      <p>
        Estimate how many bricks you need for a rectangular single or double
        wall. Enter wall length and height, brick size, and mortar joint
        thickness. Optionally add a wastage percent and price per brick.
      </p>
      <h2 id="formula">How Bricks Are Counted</h2>
      <p>
        Each brick occupies a face cell of (length + joint) × (height + joint).
        Bricks needed = ceil(wall area ÷ face cell × layers). Total with waste =
        ceil(bricks needed × (1 + waste%)). Double walls use two layers. Formula
        matches the Omni Calculator brick worksheet.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
