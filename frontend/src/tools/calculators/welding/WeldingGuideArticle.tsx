export function WeldingGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Weld strength</h2>
      <p>
        Estimate fillet and butt weld capacities from length, size, and allowable
        stress using Omni’s joint formulas.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        Single transverse fillet: P = 0.707 s σₜ l. Double fillet uses a factor
        of 2. Butt welds use throat × length × σₜ.
      </p>
    </article>
  );
}

