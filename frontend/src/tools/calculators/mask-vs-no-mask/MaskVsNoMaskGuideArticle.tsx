export function MaskVsNoMaskGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="science" className="scroll-mt-24">
        <h2>Science behind face masks</h2>
        <p>
          This page preserves a 2020-era educational comparison of community
          mask scenarios. Covering the face can reduce droplet transmission
          (source control) and inbound exposure (wearer protection). Combining
          masks with distancing was the contemporaneous public-health framing —
          not a substitute for clinical care or current guidance.
        </p>
      </section>

      <section id="types" className="scroll-mt-24">
        <h2>Types of masks</h2>
        <p>
          Default filtration efficiencies follow fabric and medical-mask
          educational values popularized after Konda et al. (ACS Nano, 2020):
          cotton ~80%, silk ~54%, flannel ~57%, chiffon ~67%, surgical ~70%,
          N95 ~95%. You can override the percentage for a custom material.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-24">
        <h2>How the calculator works</h2>
        <p>
          When you wear a mask, effective reproduction is modeled as Re = R0 ×
          (1 − p × ε)². Without a personal mask, outbound protection is removed:
          Re = R0 × (1 − p × ε). Cumulative secondary infections over 14 days
          use a 5-day serial interval geometric series. “Lives saved” multiplies
          protected infections by a historical educational 5% CFR used by the
          original 2020 presentation — not a current infection-fatality
          estimate.
        </p>
      </section>

      <section id="myths" className="scroll-mt-24">
        <h2>Myths</h2>
        <p>
          Masks do not replace ventilation, vaccination, or clinical judgment.
          Presymptomatic spread was a major reason universal masking was
          promoted historically. This calculator only compares simplified
          community prevention scenarios.
        </p>
      </section>
    </article>
  );
}
