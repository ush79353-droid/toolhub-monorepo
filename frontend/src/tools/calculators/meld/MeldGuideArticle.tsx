export function MeldGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is MELD?</h2>
      <p>
        MELD (Model for End-Stage Liver Disease) is a laboratory-based score
        historically used in transplant prioritization discussions. This tool
        shows legacy educational formulas only.
      </p>
      <h2 id="formulas">Formulas</h2>
      <p>
        Original MELD uses ln(creatinine), ln(bilirubin), and ln(INR). The 2016
        MELD-Na adjustment adds serum sodium with caps at 125–137 mmol/L.
      </p>
      <h2 id="scope">Legacy Scope</h2>
      <p>
        Current US OPTN allocation uses MELD 3.0 with additional variables and
        policy rules. Do not use this page for listing priority decisions.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for allocation and mortality caveats.</p>
    </article>
  );
}
