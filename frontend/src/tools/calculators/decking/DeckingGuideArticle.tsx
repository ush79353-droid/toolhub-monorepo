export function DeckingGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Decking Calculator Does</h2>
      <p>
        Estimate how many decking boards and fasteners you need for a
        rectangular deck, then optionally total board and fastener pack costs in
        PKR.
      </p>
      <h2 id="formula">How Boards and Fasteners Are Counted</h2>
      <p>
        Boards = ceil(deck area ÷ board face area × 1.1). Screws/nails = ceil(3.5
        × deck ft²). Hidden clips = ceil(1.75 × deck ft²). Matches the Omni
        Calculator decking worksheet example (20×13 ft → 72 boards, 910 screws).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
