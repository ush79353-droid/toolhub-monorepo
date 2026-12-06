export function FramingGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Many Studs Do I Need?</h2>
      <p>
        Count wall studs from wall length and on-center (OC) spacing. Common OC
        values are about 40 cm (≈16 in), 48.8 cm (≈19.2 in), or 61 cm (≈24 in).
      </p>
      <h2 id="formula">Stud Count Formula</h2>
      <p>
        Studs needed = ceil(wall length ÷ OC spacing) + 1. Purchase quantity
        applies the waste factor, then multiplies by price per stud for total
        cost.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for endpoint and waste details.</p>
    </article>
  );
}
