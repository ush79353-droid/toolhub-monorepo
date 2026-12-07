export function RoofTrussGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Roof truss</h2>
      <p>
        Count roof trusses from length and on-center spacing, estimate PKR
        material/install cost, or size a rafter from rise or pitch.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Truss count = ceil(roof length ÷ OC spacing + 1). Optional total =
        count×price + rate×duration. Rafter = √(rise² + run²).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 40 ft example.</p>
    </article>
  );
}
