export function RoundPenGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Round pen</h2>
      <p>
        Size a circular livestock pen from diameter or circumference, then
        count panels for a chosen panel length.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Circumference = π × diameter. Panels = ceil(circumference ÷ panel
        length).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 60 ft / 12 ft example.</p>
    </article>
  );
}
