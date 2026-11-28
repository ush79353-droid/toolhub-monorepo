export function ScoradGuideArticle() {
  return (
    <article className="prose prose-neutral max-w-none text-sm leading-relaxed text-accent">
      <section id="what" className="scroll-mt-24">
        <h2>What is atopic dermatitis?</h2>
        <p>
          Atopic dermatitis is a chronic inflammatory skin disease with barrier
          dysfunction, itch, and eczema lesions that clinicians grade with tools
          such as SCORAD.
        </p>
      </section>
      <section id="how" className="scroll-mt-24">
        <h2>How to use the SCORAD calculator?</h2>
        <p>
          Enter regional involvement (% of each region), rate six clinical signs
          (0–3), and record pruritus and sleeplessness (0–10). SCORAD = A/5 +
          7B/2 + C. Mild ≤25, moderate 26–50, severe &gt;50.
        </p>
      </section>
    </article>
  );
}
