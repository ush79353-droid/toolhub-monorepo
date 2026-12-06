export function PrivacyFenceGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Many Privacy Fence Materials?</h2>
      <p>
        Estimate posts, rails, and pickets for a straight privacy fence from
        length, post spacing, height, rails per section, and picket pitch.
      </p>
      <h2 id="formula">Posts, Rails, and Pickets</h2>
      <p>
        Posts = ceil(L / spacing) + 1. Sections = posts − 1. Post length =
        1.5 × fence height. Rails = rails per section × sections. Pickets =
        ceil(L / (picket width + spacing)).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 8 m worked example.</p>
    </article>
  );
}
