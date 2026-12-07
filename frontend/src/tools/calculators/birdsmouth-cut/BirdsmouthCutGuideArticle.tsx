export function BirdsmouthCutGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Birdsmouth Cut</h2>
      <p>
        A birdsmouth is a notch on the underside of a rafter so the seat cut
        rests on the wall plate while the overhang continues past the wall.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Run X = (W − ridge thickness) / 2. Rise Y = X · tan(θ). Segment length =
        X / cos(θ). Total rafter = segment + O / cos(θ). Heel depth cₕ = seat ·
        tan(θ). Minimum rafter depth ≈ 4 · cₕ · cos(θ) (IRC-style educational
        check).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 4-inch / 25° heel-cut example.</p>
    </article>
  );
}
