export function ShiplapGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Shiplap Coverage</h2>
      <p>
        Estimate how many shiplap boards cover a wall, subtracting door and
        window openings when needed.
      </p>
      <h2 id="formula">Board Count Formula</h2>
      <p>
        Project area = wall area − openings. Board area = board width × length.
        Boards = ceil(project area / board area), with optional waste.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
