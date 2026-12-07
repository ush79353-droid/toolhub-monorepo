export function SealantGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">How Much Sealant Do I Need?</h2>
      <p>
        Estimate joint sealant volume, waste-adjusted purchase volume, and
        cartridge count for silicone or similar sealants.
      </p>
      <h2 id="formula">Volume, Waste, and Packages</h2>
      <p>
        Volume (mL) = length (m) × width (mm) × depth (mm). Actual volume =
        volume / (1 − waste%). Packages = ceil(actual / package size). Default
        cartridge is 310 mL.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for the Omni window example.</p>
    </article>
  );
}
