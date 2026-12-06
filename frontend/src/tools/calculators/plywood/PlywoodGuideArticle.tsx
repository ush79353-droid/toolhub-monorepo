export function PlywoodGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Plywood Coverage</h2>
      <p>
        Estimate how many plywood sheets cover a rectangular surface, including
        a waste allowance for cuts and mistakes.
      </p>
      <h2 id="formula">Sheet Count Formula</h2>
      <p>
        Sheet area = sheet length × sheet width (converted to m²). Sheets =
        ceil(total area × (1 + waste%/100) / sheet area). Cost can use
        purchased whole-sheet area or needed area × PKR/m².
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
