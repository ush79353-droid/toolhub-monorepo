export function NoisePollutionGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is Maximal Noise Exposure Time?</h2>
      <p>
        Occupational hygiene guidelines recommend limiting how long a worker
        may be exposed to continuous loud sound. Higher A-weighted levels
        require shorter durations to keep daily noise dose near the recommended
        limit.
      </p>
      <h2 id="formula">NIOSH Formula</h2>
      <p>
        This calculator uses the NIOSH recommended exposure limit (REL): 85 dBA
        for an 8-hour reference with a 3 dB exchange rate. Allowable hours are
        T = 8 × 2^((85 − L) / 3), where L is the continuous level in dBA.
      </p>
      <h2 id="limits">Limits &amp; Caveats</h2>
      <p>
        Results are educational estimates for steady continuous noise. Impulse
        noise, intermittent duty cycles, hearing protection, and regulatory
        frameworks (including OSHA) require separate assessment. The estimate
        does not guarantee that hearing injury will not occur.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
