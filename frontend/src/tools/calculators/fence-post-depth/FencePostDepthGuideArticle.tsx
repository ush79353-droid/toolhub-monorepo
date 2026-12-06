export function FencePostDepthGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Fence Post Depth</h2>
      <p>
        Estimate buried depth and total post length from the above-ground fence
        height. The default depth-to-height ratio is 0.33 (⅓ minimum).
      </p>
      <h2 id="formula">Depth and Length Formula</h2>
      <p>
        Post depth = height × ratio. Post length = height × (1 + ratio). You can
        modify the ratio when needed (for example 0.40).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 6 ft worked example.</p>
    </article>
  );
}
