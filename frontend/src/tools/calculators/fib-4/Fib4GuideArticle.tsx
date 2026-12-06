export function Fib4GuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is FIB-4?</h2>
      <p>
        FIB-4 is a noninvasive fibrosis index combining age, AST, ALT, and
        platelet count (Sterling et al., 2006). It is widely discussed in viral
        hepatitis cohorts and is educational here — not a biopsy replacement.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        FIB-4 = (age × AST) / (platelets × √ALT). Companion APRI = ((AST /
        AST_ULN) / platelets) × 100 with AST_ULN fixed at 40 U/L in this tool.
      </p>
      <h2 id="interpretation">Interpretation</h2>
      <p>
        Commonly cited bands include &lt;1.45 and &gt;3.25 for advanced fibrosis
        discussions, with an indeterminate middle range. Performance is often
        described as strongest between ages ~35–65.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for calculation details.</p>
    </article>
  );
}
