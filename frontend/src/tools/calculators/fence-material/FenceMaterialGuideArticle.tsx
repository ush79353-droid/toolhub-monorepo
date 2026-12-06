export function FenceMaterialGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Fence Material Estimate</h2>
      <p>
        Estimate posts, rails, pickets, and concrete footing volume for planning
        a DIY fence. This is a material estimate, not a contractor quote.
      </p>
      <h2 id="formula">Posts, Pickets, Concrete</h2>
      <p>
        Posts = ceil(L/spacing)+1. Post length = 1.5×height. Rails and pickets
        follow the Fence Calculator. Cuboid concrete per post =
        8×width×thickness×(post length/3).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 300 ft worked example.</p>
    </article>
  );
}

