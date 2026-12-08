export function OlympicGamesSustainabilityGuideArticle() {
  return (
    <div className="space-y-8 text-[15px] leading-7 text-accent">
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
        <p>
          Pick an Olympic Games year to view ecological, social, and economic
          sustainability scores from the Olympic Sustainability Model, then see
          the combined total on a 0–100 scale.
        </p>
      </section>

      <section id="howto" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">How to use</h2>
        <p>
          Choose a Games edition from the dropdown. The calculator fills
          dimension scores and the total, plus a short ranking note for that
          year.
        </p>
      </section>

      <section id="formula" className="scroll-mt-24 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Formula</h2>
        <p>
          Dimension scores average three indicators each (ecological, social,
          economic). Total sustainability ≈ (ecological + social + economic) /
          3, using Omni’s published values for each Games (Müller et al. 2021;
          Paris 2024 as published).
        </p>
      </section>
    </div>
  );
}
