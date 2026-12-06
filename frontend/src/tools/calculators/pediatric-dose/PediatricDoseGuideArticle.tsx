export function PediatricDoseGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is This Calculator?</h2>
      <p>
        This educational worksheet converts a prescribed pediatric dose into a
        liquid volume when you know the medicine concentration. It does not
        select a drug or a milligram dose — those must come from a clinician or
        the product label.
      </p>
      <h2 id="formulas">Formulas</h2>
      <p>
        Concentration (mg/mL) = labeled mass ÷ labeled volume. For mg/kg/day
        orders, mL per dose = (dose × weight) ÷ (concentration × doses per day).
        For mg/kg/dose, frequency is not in the denominator. Fixed mg/day and
        mg/dose orders omit weight. Daily volume = mL per dose × doses per day.
        Micrograms convert as 1 mg = 1000 µg.
      </p>
      <h2 id="frequency">Frequency Abbreviations</h2>
      <p>
        qd once daily; bid twice; tid three times; qid four times; qXh every X
        hours (q1h = 24 doses/day). These map to doses per day for splitting
        daily totals.
      </p>
      <h2 id="limits">Limits</h2>
      <p>
        No maximum-dose checking, renal adjustment, or indication logic is
        applied. Always re-check the leaflet and clinical order before giving
        medicine.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
