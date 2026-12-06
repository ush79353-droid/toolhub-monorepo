export function PaintGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Paint Do You Need?</h2>
      <p>
        Estimate litres from wall area, openings, number of coats, and paint
        coverage (m² per litre).
      </p>
      <h2 id="formula">Wall Area and Coverage Formula</h2>
      <p>
        Gross walls = 2(L+W)H. Net = gross − doors − windows. Litres =
        net×coats/efficiency.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
