export function ArchGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="circular">Circular Arch</h2>
      <p>
        A circular arch is a segment of a circle. Enter the chord (base) length
        and the rise to recover the circle radius and the curved arch length.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        R = b²/(8h) + h/2, where b is the base and h is the rise. The central
        angle is θ = 2 asin(b/(2R)). Arch length S = R × θ (θ in radians).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
