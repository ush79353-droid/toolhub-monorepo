export function TruePositionGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">True position</h2>
      <p>
        Position tolerancing defines a cylindrical zone around a feature’s true
        location. This calculator checks measured offsets against that zone,
        including MMC/LMC bonus when specified.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        PV = 2√((TB−MB)²+(TC−MC)²). Bonus for MMC/LMC is |actual − MMC/LMC size|.
        Total tolerance = drawing tolerance + bonus. Excess = PV − total.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Source:{' '}
        <a
          href="https://www.omnicalculator.com/construction/true-position"
          target="_blank"
          rel="noreferrer"
        >
          Omni True Position Calculator
        </a>
        .
      </p>
    </article>
  );
}
