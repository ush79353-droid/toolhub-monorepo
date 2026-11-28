export function NihStrokeScaleGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24">
        <h2>What is the NIH Stroke Scale?</h2>
        <p>
          The NIHSS is a standardized bedside examination of consciousness,
          vision, face, motor, ataxia, sensation, language, dysarthria, and
          extinction used to quantify acute stroke impairment.
        </p>
      </section>

      <section id="scoring" className="scroll-mt-24">
        <h2>How is NIHSS scored?</h2>
        <p>
          Fifteen responses across 11 domains are scored with official caps.
          Amputation or intubation codes (UN) are recorded but not added. Sum
          only when every item has a selection.
        </p>
      </section>

      <section id="bands" className="scroll-mt-24">
        <h2>Severity bands</h2>
        <p>
          Common educational bands: 0 none; 1–4 minor; 5–15 moderate; 16–20
          moderate to severe; 21–42 severe. Local stroke pathways may use
          additional cutoffs.
        </p>
      </section>
    </article>
  );
}
