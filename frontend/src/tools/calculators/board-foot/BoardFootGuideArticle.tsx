export function BoardFootGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Board Feet</h2>
      <p>
        A board foot is a lumber volume of 1 ft × 1 ft × 1 in (144 in³). Buyers
        use it to price hardwood and softwood boards of mixed sizes.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Board feet per piece = thickness(in) × width(in) × length(ft) / 12, or
        thickness × width × length(in) / 144. Multiply by the number of boards
        for the total, then by PKR per BF for cost.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 41.67 BF hardwood example.</p>
    </article>
  );
}
