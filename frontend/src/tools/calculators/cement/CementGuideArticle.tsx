export function CementGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Cement Batching</h2>
      <p>
        Cement binds sand and gravel with water. Concrete includes gravel;
        mortar is cement + sand; paste is cement + water. Nominal mix ratios
        estimate material shares before a design mix is specified.
      </p>
      <h2 id="formula">Dry Volume and Mix Parts</h2>
      <p>
        Dry volume ≈ wet volume × 1.54 (typical 1.52–1.57). Add waste, then split
        by cement:sand:gravel parts. Cement mass = cement volume × 1,440 kg/m³
        (default). Bags = ceil(mass ÷ bag size). Water mass = cement mass ×
        water-cement ratio (editable; default 0.5).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 0.008 m³ / 1:5:10 sample.</p>
    </article>
  );
}
