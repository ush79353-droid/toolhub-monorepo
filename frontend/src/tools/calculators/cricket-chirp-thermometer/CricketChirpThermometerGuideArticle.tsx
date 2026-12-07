const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

export function CricketChirpThermometerGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate outdoor temperature from cricket (or katydid) chirp rate using
          Dolbear’s law and species-specific Omni equations.
        </p>
      </section>
      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <p className="mt-3 text-muted-foreground">
          Pick a formula, count chirps for 15 seconds (default) or one minute,
          and read temperature in °C (°F shown as a secondary value).
        </p>
      </section>
      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formulas</h2>
        <div className={formulaClass}>
          Basic / field: Tf = 50 + (N − 40) / 4
          <br />
          Snowy tree: Tf = 50 + (N − 92) / 4.7
          <br />
          Katydid: Tf = 60 + (N − 19) / 3
          <br />
          Tc = (Tf − 32) × 5/9 · N = chirps/min
        </div>
      </section>
    </article>
  );
}
