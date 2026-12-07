export function GambrelRoofGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Gambrel roof</h2>
      <p>
        A gambrel roof uses two pitches per side: a steep lower slope and a
        shallower upper slope that meet at a knuckle. This calculator follows
        Omni’s half-circle and two-pitch geometry for rafter lengths, segment
        areas, total roof area, and approximate attic volume.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Runs and rises satisfy x₁ + x₂ = W/2 and y₁ + y₂ = H, with tan Φ = y₂/x₂
        and tan θ = y₁/x₁. Rafters are √(x² + y²). Roof area uses A₂ = (L + 2g)R₂
        and A₁ = (L + 2g)(R₁ + e), then Aₜ = 2(A₁ + A₂). Half-circle also locks
        H = W/2 and θ = Φ + 45°.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for half-circle and attic volume notes.</p>
    </article>
  );
}
