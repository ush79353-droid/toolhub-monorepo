export function MetalRoofCostGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Metal roof cost</h2>
      <p>
        Estimate how many metal panels you need from roof or footprint
        measurements, then multiply by PKR price per panel.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Accessible roof: area = L × W. Footprint mode: area = L × W × pitch
        multiplier. Panels = ceil((roof area ÷ panel area) × (1 + waste%)).
        Total = panels × cost per panel.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the 10×12 m worked example.</p>
    </article>
  );
}
