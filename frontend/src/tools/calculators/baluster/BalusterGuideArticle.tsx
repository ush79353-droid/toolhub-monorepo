export function BalusterGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="how">How To Use</h2>
      <p>
        Enter railing length, number of posts, post width, baluster width, and
        desired spacing. The calculator returns how many balusters you need,
        rounding up.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Balusters needed = ceil((railing length − posts × post width) /
        (baluster width + spacing)). Example: 20 ft railing, 5 posts × 2 in, 2
        in balusters, 3 in spacing → 46 balusters.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
