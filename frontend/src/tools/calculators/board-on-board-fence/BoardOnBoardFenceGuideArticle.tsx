export function BoardOnBoardFenceGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Board-on-Board vs Conventional</h2>
      <p>
        Conventional picket fences leave gaps. Board-on-board fences overlap
        pickets so wood shrinkage does not open privacy gaps.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Sections = ceil(fence length ÷ post spacing); posts = sections + 1; rails
        = sections × rails per section. Pickets = ceil((L − w)/(w − overlap) +
        1).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
