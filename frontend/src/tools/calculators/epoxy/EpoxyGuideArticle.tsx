export function EpoxyGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Epoxy Do You Need?</h2>
      <p>
        Estimate coating volume from thickness and rectangular or circular
        surface size. 1 cm³ equals 1 mL.
      </p>
      <h2 id="formula">Volume Formula</h2>
      <p>
        Rectangular: V = L × W × t. Circular: V = π × (D/2)² × t. With thickness
        in mm and plan dimensions in cm, t_cm = thickness_mm / 10.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for unit conversion tips.</p>
    </article>
  );
}
