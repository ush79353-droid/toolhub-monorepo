export function AlzheimersGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is This Lookup?</h2>
      <p>
        This tool maps a selected Global Deterioration Scale (GDS) Alzheimer
        stage to educational stage-duration and life-expectancy ranges shown in
        the reference calculator. It does not compute an individualized survival
        estimate.
      </p>

      <h2 id="stages">GDS Stages</h2>
      <p>
        Stages run from no cognitive impairment through very severe decline.
        Stage 1 shows &quot;Not applicable&quot; for both outputs. Later stages
        display approximate duration and life-expectancy ranges that vary widely
        between people.
      </p>

      <h2 id="limits">Limits</h2>
      <p>
        Age, comorbidities, and care context strongly influence outcomes. This
        older GDS-based representation is not a biomarker staging system and is
        not medical advice.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for method notes and clinical limits.</p>
    </article>
  );
}
