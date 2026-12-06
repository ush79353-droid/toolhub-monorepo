export function LumberGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Calculate Lumber</h2>
      <p>
        Enter one piece length, width, and thickness, then the piece count. The
        calculator returns total volume and total linear length.
      </p>
      <h2 id="formula">Volume and Length Formulas</h2>
      <p>
        V_piece = L × W × T; V_total = V_piece × n; length_total = L × n.
        Optional cost = price per piece × n.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni board example.</p>
    </article>
  );
}
