export function CarbonEquivalentGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What Carbon Equivalent Means</h2>
      <p>
        Carbon equivalent compresses steel chemistry into a single hardenability
        / weldability indicator. Higher values generally mean greater cold
        cracking risk and more need for preheat or hydrogen control.
      </p>
      <h2 id="formula">Formulas (AWS, IIW, JWES, Pcm)</h2>
      <p>
        CE (AWS) = C + (Mn+Si)/6 + (Cr+Mo+V)/5 + (Cu+Ni)/15. CE (IIW) omits Si
        from the /6 term. CE (JWES) = C + Si/24 + Mn/6 + Ni/40 + Cr/5 + Mo/4 +
        V/14. Pcm = C + Si/30 + (Mn+Cu+Cr)/20 + Ni/60 + Mo/15 + V/10 + 5B. All
        inputs are weight percent.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
