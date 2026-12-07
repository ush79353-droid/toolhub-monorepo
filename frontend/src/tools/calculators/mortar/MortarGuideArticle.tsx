export function MortarGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Mortar</h2>
      <p>
        Estimate mortar bags for brick or block walls from unit count and bag
        yield, then optionally convert to total bag weight.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Bags = ceil(count ÷ yield). Total weight = bags × single bag weight.
        Omni suggests buying about 10% extra.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 5000-brick worked example.</p>
    </article>
  );
}
