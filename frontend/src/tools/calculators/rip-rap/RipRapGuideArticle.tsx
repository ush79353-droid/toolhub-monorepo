export function RipRapGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What Is Rip Rap?</h2>
      <p>
        Estimate average rock diameter (D50) for embankment protection with the
        Isbash equation, and optionally rock volume and weight from area and
        depth.
      </p>
      <h2 id="formula">Isbash D50 and Volume</h2>
      <p>
        D50 = V² / (2 × g × C² × (S − 1)), with C = 0.86 (highly turbulent) or
        1.2 (low turbulence). Volume = area × depth × (1 + waste%). Weight =
        volume × density (default 1680 kg/m³).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni 2 m/s worked example.</p>
    </article>
  );
}
