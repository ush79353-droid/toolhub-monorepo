export function ConcreteBlockGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Concrete Block Walls</h2>
      <p>
        Estimate how many CMU or cinder blocks a wall needs from wall area and
        the face size of each block, then optionally price the blocks and rough
        mortar bags.
      </p>
      <h2 id="formula">Block Count</h2>
      <p>
        Wall area = height × width. Blocks = ceil(wall area ÷ block face area).
        Mortar bags ≈ ceil(blocks ÷ 33.3) using Omni&apos;s ~3 bags per 100
        blocks rule of thumb.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 563-block example.</p>
    </article>
  );
}
