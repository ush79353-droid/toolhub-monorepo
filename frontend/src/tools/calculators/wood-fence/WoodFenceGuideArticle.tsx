export function WoodFenceGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Wood Fence Materials</h2>
      <p>
        Estimate posts, rails, and pickets for a straight wood fence from length,
        post spacing, height, and picket size.
      </p>
      <h2 id="formula">Posts, Rails, and Pickets</h2>
      <p>
        Sections = ceil(length ÷ post spacing). Posts = sections + 1. Post
        length ≈ 1.5 × fence height. Rails = rails per section × sections.
        Pickets = ceil(length ÷ (picket width + spacing)).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 17-picket example.</p>
    </article>
  );
}
