export function PediatricBloodVolumeGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="why" className="scroll-mt-24">
        <h2>Why is pediatric blood volume useful?</h2>
        <p>
          Estimated circulating volume helps frame transfusion planning and safe
          blood-draw limits, because the same milliliter absolute volume is a
          much larger fraction of a neonate’s total blood volume than an
          adult’s.
        </p>
      </section>
      <section id="how" className="scroll-mt-24">
        <h2>How is the blood volume estimated in pediatrics?</h2>
        <p>
          TBV (mL) = weight (kg) × age factor (mL/kg). Factors: premature 100;
          baby &lt;3 months 85; child &gt;3 months 75; male adolescent 70;
          female adolescent 65. Published ranges are noted beside the point
          estimate where available.
        </p>
      </section>
    </article>
  );
}
