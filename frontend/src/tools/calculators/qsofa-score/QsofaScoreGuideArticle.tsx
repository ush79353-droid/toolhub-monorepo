export function QsofaScoreGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="sepsis" className="scroll-mt-24">
        <h2>Sepsis definition</h2>
        <p>
          Sepsis-3 defines sepsis as life-threatening organ dysfunction caused
          by a dysregulated host response to infection. qSOFA is a bedside
          screen, not the full SOFA organ-failure score.
        </p>
      </section>
      <section id="creation" className="scroll-mt-24">
        <h2>quickSOFA score creation</h2>
        <p>
          The quick SOFA (qSOFA) criteria were introduced to identify infected
          patients outside the ICU who may be at higher risk of poor outcomes.
        </p>
      </section>
      <section id="criteria" className="scroll-mt-24">
        <h2>qSOFA criteria</h2>
        <p>
          One point each for GCS &lt;15, respiratory rate ≥22/min, and systolic
          BP ≤100 mmHg. Total ranges from 0 to 3.
        </p>
      </section>
      <section id="how" className="scroll-mt-24">
        <h2>How to use our qSOFA calculator?</h2>
        <p>
          Answer all three criteria. A score ≥2 is a screening flag for closer
          evaluation — not automatic ICU transfer or a sepsis label.
        </p>
      </section>
    </article>
  );
}
