export function ElevationGradeGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Elevation Grade</h2>
      <p>
        Express a hillside slope as decimal grade, percent grade, elevation
        angle, and a 1-in-N rise-to-run ratio.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        grade = rise/run; percent = 100×grade; angle = atan(grade). Editing any
        linked field updates the others while keeping run when possible.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the default 1 m / 20 m example.</p>
    </article>
  );
}
