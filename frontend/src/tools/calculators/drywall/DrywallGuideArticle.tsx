export function DrywallGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Drywall Do You Need?</h2>
      <p>
        Estimate sheetrock panels from room length, width, and height, optional
        ceiling and sloped triangles, door/window openings, panel size, and
        waste.
      </p>
      <h2 id="formula">Area and Panel Formula</h2>
      <p>
        Walls = 2(L+W)×H. Add L×W for the ceiling when included. Add
        n×(b×h/2) for sloped triangles. Subtract openings. Panels =
        ceil(net×(1+waste%)/panel area).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for waste guidance.</p>
    </article>
  );
}
