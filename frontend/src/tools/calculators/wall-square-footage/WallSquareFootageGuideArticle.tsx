export function WallSquareFootageGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Wall Square Footage</h2>
      <p>
        Estimate the paintable or paperable wall area of a rectangular, square,
        or custom-perimeter room.
      </p>
      <h2 id="formula">Perimeter × Height − Openings</h2>
      <p>
        Rectangle perimeter is 2(L1+L2); square is 4L; other uses your total wall
        length. Multiply by ceiling height, then subtract door and window areas
        (defaults 1.95 m² and 1.11 m²).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni wall-area steps.</p>
    </article>
  );
}
