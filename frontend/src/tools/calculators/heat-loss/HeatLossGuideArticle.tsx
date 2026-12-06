export function HeatLossGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Compute Heat Loss</h2>
      <p>
        Transmission heat loss through walls, windows, doors, and (when
        applicable) floor or ceiling is estimated from U-values and areas, then
        scaled by the indoor–outdoor temperature difference.
      </p>
      <h2 id="formula">U-Value Transmission Model</h2>
      <p>
        H = Σ(U × A). External wall area uses perimeter × height ×
        (externalWalls/4). Omni wall U presets: 2.2 / 1.0 / 0.6 W/(m²·K). Power =
        H × ΔT.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the W/K interpretation.</p>
    </article>
  );
}
