export function LogWeightGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How to Calculate Log Weight</h2>
      <p>
        Choose a wood species (green density), measure end diameters and length,
        then multiply volume by density. Boards use thickness × width × length.
      </p>
      <h2 id="formula">Huber&apos;s Formula</h2>
      <p>
        dm = (ds + dl) / 2 when mid diameter is unknown. V = L × π × dm² / 4.
        Mass = ρ × V × piece count.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for green-weight notes.</p>
    </article>
  );
}
