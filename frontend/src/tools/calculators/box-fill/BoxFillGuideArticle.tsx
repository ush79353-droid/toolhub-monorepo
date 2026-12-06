export function BoxFillGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What This Box Fill Calculator Does</h2>
      <p>
        Estimate the volume allowances and total box fill volume required by NEC
        2020 Article 314.16(B) for conductors, clamps, supports, devices, and
        grounding conductors.
      </p>
      <h2 id="formula">How Fill Is Counted (NEC 2020)</h2>
      <p>
        One allowance per conductor; one for a set of internal clamps; one for
        support fittings; two per device/yoke; grounding uses the 1–4 = 1 then
        +¼ rule. Multiply by Table 314.16(B) free-space values for the largest
        applicable conductor.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
