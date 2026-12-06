export function FencePicketGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Many Pickets?</h2>
      <p>
        Count pickets from fence length, picket width, and spacing. Optional
        collapsed fields estimate posts, rails, and concrete.
      </p>
      <h2 id="formula">Picket Count Formula</h2>
      <p>
        Pickets = ceil(fence length / (picket width + picket spacing)). Round up
        to the next whole picket.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 200 ft worked example.</p>
    </article>
  );
}
