export function WallpaperGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Wallpaper Do You Need?</h2>
      <p>
        Estimate rolls from wall area, door and window openings, roll size, and
        vertical pattern repeat. Results round up so you never under-buy a
        partial roll.
      </p>
      <h2 id="formula">Area and Pattern Repeat Formula</h2>
      <p>
        For a rectangular room, gross wall area A = 2 × (L + W) × H. Subtract
        door and window areas for the net area. Adjusted height h′ =
        ceil(H / p) × p. Adjusted area = net × (h′ / H). Rolls = ceil(adjusted
        area / (roll length × roll width)).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for Omni-style worked examples.</p>
    </article>
  );
}
