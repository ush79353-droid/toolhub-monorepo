export function ConcreteStairsGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Concrete Stairs</h2>
      <p>
        Estimate concrete volume for a straight flight using tread, rise, throat
        depth, and width. Optional angled risers use nosing or riser angle.
      </p>
      <h2 id="formula">Volume</h2>
      <p>
        End area = n × (t·r/2 + √(t²+r²)·dₜ). Volume = end area × width. Purchase
        volume multiplies by (1 + waste%).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 4-step example.</p>
    </article>
  );
}
