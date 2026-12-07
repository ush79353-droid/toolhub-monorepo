export function ConcreteBlockFillGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Block Core Fill</h2>
      <p>
        Hollow concrete blocks leave cells that are often grouted for strength
        and rebar bond. This tool estimates grout or concrete volume from wall
        size and block core geometry.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Core volume = (w − n·wₑ) · (t − 2·s) · h. Blocks = ceil(wall area ÷
        block face). Fill = core × blocks; final fill adds wastage (default
        5%).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 3.0×2.4 m / 90-block example.</p>
    </article>
  );
}
