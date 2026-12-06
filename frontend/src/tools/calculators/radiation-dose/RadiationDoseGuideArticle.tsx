export function RadiationDoseGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is Annual Dose?</h2>
      <p>
        People receive ionizing radiation from natural background, everyday
        surroundings, travel, and medical imaging. This educational calculator
        sums typical contribution factors to estimate an annual total in
        millirem (mrem) and millisievert (mSv).
      </p>
      <h2 id="how">How It Adds Up</h2>
      <p>
        Start with natural defaults (internal, cosmic, terrestrial). Add
        everyday toggles and smoking, travel distance, and medical exam counts
        using published consumer/educational factors. Category bars show how
        much each group contributes to the total.
      </p>
      <h2 id="units">Units</h2>
      <p>
        100 mrem = 1 mSv. The US average comparison uses 361 mrem/year from the
        Omni radiation dose article.
      </p>
      <h2 id="limits">Limits</h2>
      <p>
        Factors are illustrative averages, not a personal badge reading.
        Therapeutic radioiodine is an order-of-magnitude educational placeholder
        — actual administered activity is clinician-specific.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
