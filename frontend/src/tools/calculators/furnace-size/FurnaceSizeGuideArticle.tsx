export function FurnaceSizeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What Size Furnace Do You Need?</h2>
      <p>
        Recommended furnace capacity depends on climate (or outdoor
        temperature), heated floor area, insulation quality, sunlight exposure,
        and furnace efficiency.
      </p>
      <h2 id="formula">BTU Capacity Formula</h2>
      <p>
        size = BTU_rec × area(ft²) × F_sun × F_insulation × efficiency. BTU_rec
        comes from Omni climate zones 1–9 as a min–max range per square foot.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for Manual J and efficiency notes.</p>
    </article>
  );
}
