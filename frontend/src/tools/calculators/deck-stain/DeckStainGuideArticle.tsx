export function DeckStainGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Deck Stain Calculator Does</h2>
      <p>
        Estimate how many US gallons of deck stain you need from floor area,
        optional railing and steps, coats, and a coverage factor.
      </p>
      <h2 id="formula">How Stain Volume Is Estimated</h2>
      <p>
        Floor = length × width. With railing uses length × height. Steps use
        count × width × 1 ft tread depth. Stain gallons = total area × coats ÷
        coverage (default 175 ft²/gal), matching Omni Calculator.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
