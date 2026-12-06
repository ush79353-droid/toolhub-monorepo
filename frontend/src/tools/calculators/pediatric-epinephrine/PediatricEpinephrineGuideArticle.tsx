export function PediatricEpinephrineGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What This Tool Covers</h2>
      <p>
        This calculator estimates epinephrine milligrams and liquid volume from
        weight for four educational contexts: cardiac-arrest IV/IO, historical
        endotracheal alternative, anaphylaxis intramuscular dosing, and
        nebulized L-epinephrine teaching doses used for croup. Contexts are not
        interchangeable.
      </p>
      <h2 id="sources">Verified Sources</h2>
      <p>
        Cardiac-arrest IV/IO dosing follows the AHA/AAP PALS 2025 Pediatric
        Cardiac Arrest Algorithm (0.01 mg/kg of 0.1 mg/mL, max 1 mg). ET dosing
        follows historical AHA medication tables with the modern preference for
        IV/IO. Anaphylaxis IM follows the AAAAI/ACAAI 2023 anaphylaxis practice
        parameter (0.01 mg/kg of 1 mg/mL, pediatric educational max 0.3 mg).
        Nebulized figures are common croup teaching doses, not PALS arrest
        doses.
      </p>
      <h2 id="concentrations">1:1,000 vs 1:10,000</h2>
      <p>
        1:1,000 means 1 mg/mL. 1:10,000 means 0.1 mg/mL. Volume = dose (mg) ÷
        concentration (mg/mL). Using the wrong concentration is a critical
        medication error — always read the ampule label.
      </p>
      <h2 id="limits">Limits</h2>
      <p>
        Newborn-specific NRP algorithms, continuous infusions, and racemic
        epinephrine products are out of scope. This is not an emergency
        substitute.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
