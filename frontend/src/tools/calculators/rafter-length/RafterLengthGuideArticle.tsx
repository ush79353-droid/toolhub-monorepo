export function RafterLengthGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Rafter length</h2>
      <p>
        Size a roof rafter from rise and run (half-span), or from pitch percent,
        and optionally count trusses along the roof length.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Rafter = √(rise² + run²). With pitch %, rise = run × (pitch/100). Truss
        count = ceil(roof length ÷ on-center spacing + 1).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 12 ft / 4:12 example.</p>
    </article>
  );
}
