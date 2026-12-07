export function WoodBeamSpanGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Wood beam span</h2>
      <p>
        Compare uniform-load deflection, bending, and shear demands to adjusted
        NDS allowable design values for common dimension lumber.
      </p>
      <h2 id="formula">Checks</h2>
      <p>
        δ = 5wL⁴/(384EI), δₘₐₓ = L/N, fb = M/S with M = wL²/8, fv = wL/(2bd).
        Allowables use reference Fb, Fv, Emin with adjustment factors (default
        1.0 for dry normal use).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Sources: Omni Wood Beam Span Calculator; AWC NDS 2018 Supplement Table
        4A (subset).
      </p>
    </article>
  );
}
