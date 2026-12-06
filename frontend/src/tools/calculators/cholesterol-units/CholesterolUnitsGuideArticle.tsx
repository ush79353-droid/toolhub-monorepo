export function CholesterolUnitsGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is This Converter?</h2>
      <p>
        Bidirectional conversion between mg/dL and mmol/L for serum cholesterol
        (total/HDL/LDL) and for triglycerides. Educational unit helper only.
      </p>
      <h2 id="factors">Conversion Factors</h2>
      <p>
        Cholesterol: mmol/L = mg/dL / 38.67. Triglycerides: mmol/L = mg/dL /
        88.57 (NCBI Bookshelf NBK83505).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for factor details.</p>
    </article>
  );
}
