export function StairCarpetGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Stair Carpet</h2>
      <p>
        Estimate carpet length and width for a flight of stairs, including
        optional nosing overhangs, landing depth, and cut allowances.
      </p>
      <h2 id="formula">Length Formula</h2>
      <p>
        Without nosing: L = n·rise + (n−1)·tread + landing + extra length. With
        nosing, replace rise with the per-step nosing path V. Width = stair
        width + extra width. Area uses centimetres converted to m².
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
