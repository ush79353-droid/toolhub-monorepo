export function ConcreteDrivewayCostGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Driveway Cost</h2>
      <p>
        Estimate concrete slab volume, gravel base, rebar grid length and piece
        count, wooden form length, and optional PKR material costs.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Concrete = L×W×depth. Gravel = L×W×gravel depth. Rebar rows =
        ((L−2e)/s)×(W−2e); columns = ((W−2e)/s)×(L−2e). Forms = 2(L+W).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 100×4 m Omni example.</p>
    </article>
  );
}
