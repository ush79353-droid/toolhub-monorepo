export function PunchForceGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Punching Force</h2>
      <p>
        Punching shears a slug from sheet metal when stress along the cut
        perimeter exceeds the material shear strength.
      </p>
      <h2 id="formula">F = P · t · S</h2>
      <p>
        Punching force equals hole perimeter times sheet thickness times shear
        strength. Material presets fill typical shear values (for example
        Al6061-O ≈ 82.7 MPa). This is not a press-capacity or die-clearance
        design.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
