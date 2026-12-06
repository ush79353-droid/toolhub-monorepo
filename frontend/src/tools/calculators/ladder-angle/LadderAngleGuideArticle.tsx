export function LadderAngleGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Calculate Ladder Angle</h2>
      <p>
        A ladder leaning against a wall forms a right triangle. Reach is the
        vertical contact height, bottom is the horizontal setback, and working
        length is the ladder hypotenuse.
      </p>
      <h2 id="formula">Right-Triangle Formulas</h2>
      <p>
        α = atan(R/B), L = √(R² + B²), R = L·sin(α), B = L·cos(α). Enter any two
        values to solve the others.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 4:1 rule.</p>
    </article>
  );
}
