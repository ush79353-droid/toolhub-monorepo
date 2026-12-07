export function ThinsetGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What is thinset?</h2>
      <p>
        Thinset is a cementitious tile adhesive (often polymer-modified). This
        calculator estimates wet volume from tiled area and bed thickness, then
        converts to dry bag counts.
      </p>
      <h2 id="formula">How to calculate</h2>
      <p>
        Volume V = area × thickness. Wet weight = density × V × (1 + wastage).
        Dry weight = wet × dry material %. Bags = ceil(dry ÷ bag weight). Total
        cost = bags × price per bag. Default density 2162 kg/m³ and 50% dry
        follow Omni’s thinset guide.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Always verify coverage charts on your thinset packaging — site
        conditions and notch technique change yield.
      </p>
    </article>
  );
}
