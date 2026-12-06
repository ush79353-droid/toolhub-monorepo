export function CholesterolRatioGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Are Cholesterol Ratios?</h2>
      <p>
        This calculator reports three educational lipid ratios from a fasting
        panel: total cholesterol / HDL, triglycerides / HDL, and LDL / HDL.
        Ratios do not replace absolute LDL targets or formal cardiovascular risk
        assessment.
      </p>

      <h2 id="formula">Formulas and Units</h2>
      <p>
        TC/HDL = TC ÷ HDL; LDL/HDL = LDL ÷ HDL; TG/HDL = TG ÷ HDL. Convert
        cholesterol species with ×/÷ 38.67 and triglycerides with ×/÷ 88.57
        (NCBI NBK83505). Checking &quot;Show the above ratio in mmol/L&quot;
        recomputes TG/HDL after converting TG and HDL to mmol/L and applies the
        mmol/L teaching bands.
      </p>

      <h2 id="faq">FAQ</h2>
      <p>
        See the FAQ accordion for the 274/61 example and unit-conversion notes.
      </p>
    </article>
  );
}
