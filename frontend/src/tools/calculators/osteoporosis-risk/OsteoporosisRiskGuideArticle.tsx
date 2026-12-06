export function OsteoporosisRiskGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is the OST Score?</h2>
      <p>
        The Osteoporosis Self-Assessment Tool (OST) is a two-variable screen
        based on age and body weight. It helps frame whether bone-density
        testing may be worth discussing with a clinician. It does not diagnose
        osteoporosis and is not a FRAX 10-year fracture probability.
      </p>
      <h2 id="formula">Formula and Bands</h2>
      <p>
        <strong>OST = 0.2 × (weight in kg − age in years)</strong>. Educational
        postmenopausal bands used here (Ahmadzadeh et al., 2014): low when OST
        &gt; 1, moderate when −3 &lt; OST &lt; 1 (with OST = 1 treated as
        moderate), and high when OST ≤ −3. USPSTF discussions of selected tools
        often cite OST &lt; 2 as an increased-risk threshold for considering DXA
        in younger postmenopausal women.
      </p>
      <h2 id="limits">Limits</h2>
      <p>
        Male three-tier consumer cutoffs are not applied here because USPSTF
        concludes evidence is insufficient for routine screening in men. Always
        interpret results with a clinician and local guidelines.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
