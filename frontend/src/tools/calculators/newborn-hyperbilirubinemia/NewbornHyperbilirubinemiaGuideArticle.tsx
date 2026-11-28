export function NewbornHyperbilirubinemiaGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="why" className="scroll-mt-24">
        <h2>Why measure hyperbilirubinemia?</h2>
        <p>
          High bilirubin can injure the newborn brain (kernicterus). Hour-specific
          phototherapy and exchange thresholds help clinicians decide when to
          escalate care — always alongside examination and local protocols.
        </p>
      </section>

      <section id="edition" className="scroll-mt-24">
        <h2>Which guideline edition is this?</h2>
        <p>
          This calculator is a historical educational implementation of the AAP
          2004 guideline curves (Pediatrics 2004;114:297), digitized in Biligram
          (GPL-3). It is not the AAP 2022 revision. Never mix editions.
        </p>
      </section>

      <section id="how" className="scroll-mt-24">
        <h2>How to use this calculator</h2>
        <p>
          Enter age, optional TSB, gestation band, and risk-factor presence. The
          tool maps to lower / medium / higher 2004 risk tiers and interpolates
          phototherapy and exchange thresholds. Toggle charts for the three
          historical curves.
        </p>
      </section>
    </article>
  );
}
