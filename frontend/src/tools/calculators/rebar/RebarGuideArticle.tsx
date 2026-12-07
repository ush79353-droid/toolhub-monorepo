export function RebarGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Rebar for a Slab?</h2>
      <p>
        Estimate orthogonal rebar mesh length, stock pieces, and PKR cost for a
        rectangular concrete slab from length, width, bar spacing, and edge
        cover.
      </p>
      <h2 id="formula">Grid, Length, and Pieces</h2>
      <p>
        Grid length = slab length − 2 × edge spacing (same for width). Bars
        along each direction = ceil(grid / spacing) + 1. Total length sums
        bars × opposite grid size. Pieces = ceil(total / stock length). Cost =
        pieces × price each (PKR denomination only).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 6 × 4 m worked example.</p>
    </article>
  );
}
